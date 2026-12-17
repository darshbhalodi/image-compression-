import sharp, { FormatEnum } from 'sharp';

type Format = keyof FormatEnum;

/** Formats whose file size can be steered (quality, or colours for PNG). */
export const TARGET_SIZE_FORMATS: Format[] = ['jpeg', 'jpg', 'png', 'webp', 'avif', 'tiff', 'tif'];

/** Highest quality tried: above this, files grow a lot for no visible gain. */
const MAX_QUALITY = 95;
/** Lowest quality used before the photo is made smaller instead. */
const MIN_QUALITY = 60;
/** Lowest quality used once the photo is at its smallest allowed size. */
const LAST_RESORT_QUALITY = 20;
/** The long edge is never scaled below this many pixels. */
const MIN_LONG_EDGE = 800;
/** PNG colour counts tried, in order, once the image is at its smallest size. */
const PNG_LAST_RESORT_COLOURS = [128, 64, 32, 16];

/** What was used for an attempt: a quality (lossy formats) or PNG settings. */
type Level = { quality: number } | { lossless: true } | { colours: number };

export interface TargetSizeResult {
  data: Buffer;
  size: number;
  /** Lossy formats: the quality used. */
  quality?: number;
  /** PNG: true when saved without colour reduction. */
  lossless?: boolean;
  /** PNG: number of palette colours, when reduced. */
  colours?: number;
  width: number;
  height: number;
  /** True when the file is at or under the target size. */
  reached: boolean;
}

export function supportsTargetSize(format: Format) {
  return TARGET_SIZE_FORMATS.includes(format);
}

function encodeOptions(format: Format, processOptions: any, level: Level) {
  const base = { ...(processOptions || {}) };
  if ('lossless' in level) {
    return { ...base, palette: false, compressionLevel: 9 };
  }
  if ('colours' in level) {
    return { ...base, palette: true, colours: level.colours, quality: 100, compressionLevel: 9 };
  }
  if (format === 'tiff' || format === 'tif') {
    return { ...base, compression: 'jpeg', quality: level.quality };
  }
  return { ...base, quality: level.quality, lossless: false };
}

/**
 * Encode the (already transformed) image as close under `targetBytes` as
 * possible, keeping as much quality as it can:
 *
 * - JPEG, WebP, AVIF, TIFF: highest quality (60–95) that fits. If quality 60
 *   is still too big, scale the image down step by step (never below
 *   MIN_LONG_EDGE on the long side), then as a last resort go below 60.
 * - PNG: lossless if it fits, else 256 colours, then scale down, then as a
 *   last resort fewer colours.
 *
 * If the target can't be met at all, the smallest file found is returned with
 * reached = false.
 */
export async function encodeToTargetSize(
  stream: sharp.Sharp,
  format: Format,
  processOptions: any,
  targetBytes: number,
  orientation?: number,
): Promise<TargetSizeResult> {
  // Decode once to raw pixels, so each attempt below only has to encode.
  const { data: pixels, info } = await stream.clone().raw().toBuffer({ resolveWithObject: true });
  const fullWidth = info.width;
  const fullHeight = info.height;
  const minScale = Math.min(1, MIN_LONG_EDGE / Math.max(fullWidth, fullHeight));

  const encode = async (level: Level, scale: number): Promise<TargetSizeResult> => {
    let s = sharp(pixels, {
      raw: { width: fullWidth, height: fullHeight, channels: info.channels },
      limitInputPixels: false,
    });
    if (scale < 1) {
      s = s.resize({ width: Math.max(1, Math.round(fullWidth * scale)) });
    }
    // Raw pixels carry no EXIF; keep the camera's rotation flag so portrait
    // photos still display upright.
    if (orientation && orientation > 1) {
      s = s.withMetadata({ orientation });
    }
    const { data, info: out } = await s
      .toFormat(format, encodeOptions(format, processOptions, level))
      .toBuffer({ resolveWithObject: true });
    return {
      data,
      size: data.length,
      ...level,
      width: out.width,
      height: out.height,
      reached: data.length <= targetBytes,
    };
  };

  // File size grows roughly with pixel count, so scale both edges by the
  // square root of the size ratio, with a little margin. Shrink at least 10%
  // and at most 50% per step.
  const nextScale = (scale: number, size: number) =>
    Math.max(minScale, scale * Math.min(0.9, Math.max(0.5, Math.sqrt(targetBytes / size) * 0.95)));

  if (format === 'png') {
    const lossless = await encode({ lossless: true }, 1);
    if (lossless.reached) return lossless;
    let scale = 1;
    let attempt: TargetSizeResult;
    while (true) {
      attempt = await encode({ colours: 256 }, scale);
      if (attempt.reached || scale <= minScale) break;
      scale = nextScale(scale, attempt.size);
    }
    for (const colours of PNG_LAST_RESORT_COLOURS) {
      if (attempt.reached) break;
      attempt = await encode({ colours }, scale);
    }
    return attempt;
  }

  // Highest quality q in (low.quality, high] that fits, given that `low` fits.
  const searchQuality = async (low: TargetSizeResult, high: number, scale: number) => {
    let best = low;
    let lo = low.quality! + 1;
    let hi = high;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      const attempt = await encode({ quality: mid }, scale);
      if (attempt.reached) {
        best = attempt;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return best;
  };

  const top = await encode({ quality: MAX_QUALITY }, 1);
  if (top.reached) return top;

  let scale = 1;
  while (true) {
    const atMin = await encode({ quality: MIN_QUALITY }, scale);
    if (atMin.reached) {
      return searchQuality(atMin, scale === 1 ? MAX_QUALITY - 1 : MAX_QUALITY, scale);
    }
    if (scale <= minScale) break;
    scale = nextScale(scale, atMin.size);
  }

  // Smallest allowed size and still too big: go below MIN_QUALITY.
  const lastResort = await encode({ quality: LAST_RESORT_QUALITY }, scale);
  if (!lastResort.reached) return lastResort;
  return searchQuality(lastResort, MIN_QUALITY - 1, scale);
}
