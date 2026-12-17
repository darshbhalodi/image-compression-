export const APP_NAME = 'DS Compression';

export const COMPANY_NAME = 'Shivam Dynamic';

export const COMPANY_URL = 'https://shivam-dynamic.vercel.app/';

export const COMPANY_CONTACT_URL = 'https://shivam-dynamic.vercel.app/#contact';

// DS Compression is a modified version of PicSharp (AGPL-3.0). Keep this
// credit and link visible in the app (AGPL-3.0, section 5).
export const UPSTREAM_NAME = 'PicSharp by AkiraBit';

export const UPSTREAM_URL = 'https://github.com/AkiraBit/PicSharp';

export const SETTINGS_FILE_NAME = 'settings.json';

export const DEFAULT_SETTINGS_FILE_NAME = 'settings.default.json';

export const VALID_TINYPNG_IMAGE_EXTS = ['png', 'jpg', 'jpeg', 'webp', 'avif'];

export const VALID_IMAGE_EXTS = [...VALID_TINYPNG_IMAGE_EXTS, 'svg', 'gif', 'tiff', 'tif'];

export const VALID_IMAGE_MIME_TYPES = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  gif: 'image/gif',
  tiff: 'image/tiff',
  tif: 'image/tiff',
};

export enum SettingsKey {
  Language = 'language',
  Autostart = 'autostart',
  AutoCheckUpdate = 'auto_check_update',
  PrivacyMode = 'privacy_mode',
  CompressionMode = 'compression_mode',
  CompressionType = 'compression_type',
  CompressionLevel = 'compression_level',
  CompressionKeepMetadata = 'compression_keep_metadata',
  Concurrency = 'concurrency',
  CompressionThresholdEnable = 'compression_threshold_enable',
  CompressionThresholdValue = 'compression_threshold_value',
  CompressionTargetSizeEnable = 'compression_target_size_enable',
  CompressionTargetSizeValue = 'compression_target_size_value',
  CompressionTargetSizeUnit = 'compression_target_size_unit',
  CompressionOutput = 'compression_output',
  CompressionOutputSaveAsFileSuffix = 'compression_output_save_as_file_suffix',
  CompressionOutputSaveToFolder = 'compression_output_save_to_folder',
  CompressionConvertEnable = 'compression_convert_enable',
  CompressionConvert = 'compression_convert',
  CompressionConvertAlpha = 'compression_convert_alpha',
  CompressionResizeEnable = 'compression_resize_enable',
  CompressionResizeDimensions = 'compression_resize_dimensions',
  CompressionResizeFit = 'compression_resize_fit',
  CompressionWatermarkType = 'compression_watermark_type',
  CompressionWatermarkPosition = 'compression_watermark_position',
  CompressionWatermarkText = 'compression_watermark_text',
  CompressionWatermarkTextColor = 'compression_watermark_text_color',
  CompressionWatermarkFontSize = 'compression_watermark_text_font_size',
  CompressionWatermarkImagePath = 'compression_watermark_image_path',
  CompressionWatermarkImageOpacity = 'compression_watermark_image_opacity',
  CompressionWatermarkImageScale = 'compression_watermark_image_scale',
  CompressionWatchFileIgnore = 'compression_watch_file_ignore',
  TinypngApiKeys = 'tinypng_api_keys',
  TinypngPreserveMetadata = 'tinypng_preserve_metadata',
}

export enum CompressionMode {
  Auto = 'auto',
  Remote = 'remote',
  Local = 'local',
}

export enum CompressionType {
  Lossless = 'lossless',
  Lossy = 'lossy',
}

export enum TargetSizeUnit {
  KB = 'KB',
  MB = 'MB',
}

/** Quick picks for the target file size (toolbar and settings). */
export const TARGET_SIZE_PRESETS: Array<{ value: number; unit: TargetSizeUnit }> = [
  { value: 100, unit: TargetSizeUnit.KB },
  { value: 200, unit: TargetSizeUnit.KB },
  { value: 500, unit: TargetSizeUnit.KB },
  { value: 1, unit: TargetSizeUnit.MB },
  { value: 2, unit: TargetSizeUnit.MB },
  { value: 5, unit: TargetSizeUnit.MB },
];

export enum CompressionOutputMode {
  Overwrite = 'overwrite',
  SaveAsNewFile = 'save_as_new_file',
  SaveToNewFolder = 'save_to_new_folder',
}

export enum TinypngMetadata {
  Copyright = 'copyright',
  Creator = 'creator',
  Location = 'location',
}

export enum ConvertFormat {
  Avif = 'avif',
  Webp = 'webp',
  Jpg = 'jpg',
  Png = 'png',
}

export enum ResizeFit {
  Contain = 'contain',
  Cover = 'cover',
  Fill = 'fill',
  Inside = 'inside',
  Outside = 'outside',
}

export enum WatermarkType {
  None = 'none',
  Text = 'text',
  Image = 'image',
}

export enum WatermarkPosition {
  Top = 'north',
  TopLeft = 'northwest',
  TopRight = 'northeast',
  Bottom = 'south',
  BottomRight = 'southeast',
  BottomLeft = 'southwest',
  Left = 'west',
  Right = 'east',
  Center = 'center',
}
