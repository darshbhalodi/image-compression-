# DS Compression — Project Plan

**Product:** DS Compression, a photo compression and conversion app for studios
**Company:** Shivam Dynamic — https://shivam-dynamic.vercel.app/
**Platform:** Windows 10/11, x64
**Status:** Phase 0 (setup) and Phase 1 (rebrand) are done. The app builds and runs from source on Windows, and unused upstream code was cleaned out.
**Based on:** PicSharp v2.2.7 by AkiraBit (AGPL-3.0). This folder started as an unmodified copy of that source.

---

## 1. Goal

A studio receives camera photos that won't open on phones, or are too big to send:

- RAW files (`.CR2/.CR3`, `.NEF`, `.ARW`, `.RAF`, `.DNG`) don't open on phones.
- Camera JPEGs are 20–60 MB, too big for WhatsApp, email and websites.
- HEIC/TIFF files don't open everywhere.
- Adobe RGB photos look dull on phones, and portraits can show up sideways.

**DS Compression turns any camera photo into a phone-ready JPEG under a size you choose (e.g. 500 KB, 1 MB, 2 MB), in batches, without touching the originals.**

---

## 2. Brand and naming

| Item | PicSharp (now) | DS Compression (new) |
|---|---|---|
| Product name | PicSharp | **DS Compression** |
| App identifier | `com.PicSharp.app` | `com.shivamdynamic.dscompression` |
| Root package | `@picsharp/monorepo` | `@ds-compression/monorepo` |
| App folder and package | `apps/picsharp-app`, `@picsharp/picsharp-app` | `apps/ds-app`, `@ds-compression/app` |
| Sidecar folder and package | `packages/picsharp-sidecar` | `packages/ds-sidecar`, `@ds-compression/sidecar` |
| Rust crate, lib, CLI | `PicSharp`, `picsharp_lib`, `picsharp-cli` | `ds-compression`, `ds_compression_lib`, `ds-compression-cli` |
| Sidecar binary | `binaries/picsharp-sidecar` | `binaries/ds-sidecar` |
| Env variables | `PICSHARP_SIDECAR_*` | `DS_SIDECAR_*` |
| Build constants | `__PICSHARP_*__` | `__DS_*__` |
| Deep link | `picsharp://` | `dscompression://` |
| Window labels | `picsharp_*` | `ds_*` |
| Homepage | github.com/AkiraBit/PicSharp | https://shivam-dynamic.vercel.app/ |
| Copyright | AkiraBit | © 2026 Shivam Dynamic · Based on PicSharp by AkiraBit |

**Brand style** (taken from the company website):
- Ink `#1F1B16`
- Paper `#F1EBE1`
- Font: Courier Prime (monospace)
- Logo: the website's `icon.svg`, exported to `.ico` and `.png` app icons

> Note: the company URL given was `shiavm-dynamic.vercel.app`, which returns 404. The working site is **shivam-dynamic.vercel.app**, so that is used here.

---

## 3. Phases

Each phase ends with something that runs. Do them in order.

### Phase 0 — Setup and baseline (about 0.5 day)
- [x] Node 26, pnpm 9.15, git and WebView2 are installed.
- [x] Rust (stable, MSVC) and Visual Studio 2022 Build Tools (C++) are installed.
- [x] `git init` and commit the untouched source as the baseline.
- [x] Fix the dev scripts for Windows: `VAR=x cmd` doesn't work in Windows shells, so switch to `cross-env`.
- [x] The sidecar is installed with npm and its own `package-lock.json`, as upstream CI does, and is no longer in the pnpm workspace. Under pnpm, the newer pkg version can't fetch a Node 20 base binary.
- [x] Build the sidecar (`build-sea:win-x64`) and copy it to `src-tauri/binaries/`. Tested: it starts, pings, compresses, and watch mode streams events.
- [x] Run `pnpm dev-app`: the DS Compression window opens.
- [x] Cleanup: removed dead Rust code (`image_processor/`, `tinify.rs`, `stream.rs`, `upload.rs`, unused functions) and 13 unused crates; 14 unused frontend files and 8 npm packages; unused sidecar files and 7 npm packages; the duplicate `package-lock.json` files, the stale inner `Cargo.lock` and `.changeset/`. macOS and Linux support is kept: it is compiled out on Windows.
- **Done when:** the original app runs from source on this PC, unchanged.

### Phase 1 — Rebrand (about 1–2 days)
"PicSharp" appears 232 times in 53 files. Change them group by group:
- [x] **Config:** `package.json` ×3, `Cargo.toml` ×2, `tauri.conf.json` and the per-OS configs, `capabilities/*.json`, `pnpm-workspace.yaml`.
- [x] **Folders:** rename `apps/picsharp-app` → `apps/ds-app` and `packages/picsharp-sidecar` → `packages/ds-sidecar`, then fix the paths.
- [x] **Rust:** `lib.rs`, `main.rs`, `window.rs`, `command.rs` (the sidecar kill name), `bin/cli.rs`.
- [x] **Frontend:** `store/app.ts` (sidecar name and env vars), `utils/window.ts`, `menu.ts`, `tray.ts`, `vite.config.ts`, `vite-env.d.ts`, `index.html`.
- [x] **Sidecar:** `config/index.ts`, `index.ts`, `app.ts`, `thread-pool.ts`, `apm.ts` (env var names).
- [x] **Text:** `i18n/locales/en-US.ts`, plus `zh-CN` (kept and translated for now). Also the About page (`settings/about/*`: version, links, feedback) and the update page.
- [x] **Visuals:** app icons generated from `brand/ds-logo.svg` (`src-tauri/icons/*`, favicon, sidebar logo). The brand palette was added to Tailwind as `brand.blue/orange/cream/ink`.
- [ ] **Moved to Phase 7:** restyling the UI to use the brand colours, since the components use fixed grey classes everywhere. Courier Prime is left out of the UI because it's hard to read at small sizes.
- [x] **Docs:** new `README.md` with "Based on PicSharp" credit. Replace `doc/` screenshots. Delete CONTRIBUTING and the issue templates or rewrite them.
- **Done when:** the app installs as "DS Compression" with your icon, and `grep -ri picsharp` finds only the credit lines.

### Phase 2 — Remove the original author's services (about 0.5 day)
- [ ] **Sentry** (`utils/apm.ts`, sidecar `apm.ts`): remove it, or switch to your own DSN.
- [ ] **Aptabase analytics** (`main.tsx`, `useReport.ts`, `utils/index.ts`, `utils/apm.ts`; the Rust plugin is already gone): remove it. It currently sends file paths, which you don't want for client photos.
- [ ] **Auto-updater:** it points to AkiraBit's GitHub. Turn it off, or create your own GitHub repo and signing key (`pnpm tauri signer generate`).
- [ ] **TinyPNG:** keep it as an optional online mode, or remove it so the app is fully offline and private.
- [ ] Tighten `capabilities/default.json`: remove the `https://*` remote access and the Sentry and Aptabase URLs.
- **Done when:** the app makes no network calls unless you turn on TinyPNG or updates.

### Phase 3 — Security and bug fixes (about 1 day)
From the analysis of the PicSharp code:
- [ ] Sidecar local API: add a random token per launch and allow only the app's own origin, instead of CORS `*`.
- [ ] `lib.rs` launch payload: build it with `serde_json` to stop file-name script injection.
- [ ] TinyPNG overwrite path: write to a temp file, then rename, so the original can't be corrupted.
- [ ] `watch.tsx` / `toolbar-compress.tsx`: fix the crash when a result can't be matched to its file.
- [ ] TinyPNG: hash the output file, not the input (watch-mode duplicates).
- [ ] Windows process kill: use `taskkill /IM ds-sidecar.exe` (the current filter fails on Windows).
- [ ] Watermark text: escape `&` and `<` before passing it to Pango.
- **Done when:** each fix has been checked by hand on Windows.

### Phase 4 — Compress to a target size (core feature, about 2–3 days)
**Setting:** "Max file size" = off / 300 KB / 500 KB / 1 MB / 2 MB / custom, in KB or MB.

**Algorithm**, a new sidecar service `services/compress/target-size.ts`:
1. Decode once, auto-rotate, convert to sRGB.
2. Search for the JPEG quality (mozjpeg) between 95 and 60 that gives the largest file still under the target. That takes about 6–7 encodes, done in memory.
3. If quality 60 is still too big, shrink the longest side by 15% and repeat. Stop at 800 px.
4. If the original is already under the target, keep it (or copy it, depending on the save mode).
5. Return the final quality, the dimensions, and the size.

**Files:**
- Sidecar: new controller `/api/compress/target-size`, a new task type in `workers/dispatcher.ts`, and the service above.
- App: `constants.ts` (new `SettingsKey`s), `store/settings.ts`, `resources/settings.default.json`, `utils/compressor.ts` (route to the new endpoint when a target is set), new settings UI `pages/settings/compression/target-size.tsx`, and i18n strings.
- File card: show "48.2 MB → 980 KB ✓ (q82, 3000px)".
- **Done when:** 100 mixed camera JPEGs all come out ≤ 1 MB, look good on a phone, and the originals are unchanged.

### Phase 5 — Phone-ready output (about 1 day)
- [ ] Output format: always JPEG (an option on the "Phone" preset).
- [ ] Auto-rotate from EXIF orientation.
- [ ] Convert colour to sRGB and embed the sRGB profile.
- [ ] Metadata choices: keep copyright and studio name; strip GPS and the camera serial number.
- [ ] Rename pattern: `{client}_{###}.jpg` or the original name plus a suffix.
- **Done when:** portraits are upright and colours match the camera screen on Android and iPhone.

### Phase 6 — RAW and HEIC input (about 3–5 days)
sharp's prebuilt binaries can't read RAW or HEIC, so this adds a decode step:
- [ ] **RAW, option A (default):** take the full-size JPEG preview stored inside each RAW file. It's fast and looks like the camera screen.
- [ ] **RAW, option B (fallback):** fully decode with LibRaw, bundled as a second helper program, for files whose preview is too small.
- [ ] **HEIC:** decode with libheif (WASM) in the sidecar.
- [ ] Add the extensions to the three accepted-file lists: `src/constants.ts`, sidecar `constants.ts`, Rust `file.rs` (`get_file_mime_type`). Also add them to the Windows file associations in `tauri.conf.json`.
- [ ] The output never overwrites the RAW file; it always writes a new `.jpg`.
- **Done when:** a folder of your camera's RAW files converts to JPEGs under the target size. *Needs your camera models to test.*

### Phase 7 — Studio presets and workflow (about 2 days)
- [ ] **Preset bar:**

  | Preset | Size | Long side | Watermark |
  |---|---|---|---|
  | WhatsApp to client | 1 MB | 2048 px | on |
  | Instagram | 500 KB | 1080 px | — |
  | Website | 300 KB | 1600 px | — |
  | Print | no limit | full size | best quality, no watermark |

- [ ] Your own presets, saved by name.
- [ ] Default save mode "Save to new folder": `<original folder>\DS-Phone\`. Never overwrite in studio mode.
- [ ] Watch folder (already exists): point it at the card import folder for automatic conversion.
- [ ] Batch summary: "120 photos · 3.2 GB → 98 MB · 2 failed", with an open-folder button.
- [ ] Studio logo watermark using the existing watermark feature, with the Shivam Dynamic logo as the default.
- **Done when:** a whole shoot converts in one click with the right preset.

### Phase 8 — Windows installer and release (about 1 day)
- [ ] Version `1.0.0`, and only an x64 NSIS installer (`--bundles nsis`).
- [ ] Optional: a code-signing certificate to cut down SmartScreen warnings.
- [ ] Rewrite `.github/workflows/release.yml` for Windows only, with no Apple secrets.
- [ ] Optional: auto-update through your own GitHub Releases.
- **Done when:** `DS-Compression_1.0.0_x64-setup.exe` installs on a clean Windows PC.

### Phase 9 — Testing (ongoing)
- [ ] Sample set: 20 RAW files per camera brand, 50 camera JPEGs, HEIC, PNG, portrait and landscape shots, Adobe RGB files, and photos with odd file names (spaces, quotes, Gujarati or Hindi characters).
- [ ] Automated tests for the target-size algorithm (size ≤ target, quality floor, resize fallback).
- [ ] Check every result by eye on a phone, both Android and iPhone.

**Total:** about 2.5–3.5 weeks for one developer. Phases 0–5 alone (about 1 week) already solve "too big for phones" for JPEG cameras.

---

## 4. License (AGPL-3.0) — what you must do
- Keep the `LICENSE` file and the original copyright notice. Add yours next to it.
- Say clearly that DS Compression is based on PicSharp by AkiraBit and has been modified.
- **Using it only inside your studio:** no other obligations.
- **Giving or selling the app to others:** you must also give them the full source code of your version under AGPL-3.0.
- You can't make it closed source. If you want a closed product later, you'd need to rewrite the code you copied, or get the author's permission.

---

## 5. Decisions needed
1. **Cameras:** which brands and models do you use, and do you shoot RAW, JPEG, or both? (Phase 6)
2. **TinyPNG:** keep it as an optional online mode, or go fully offline? (Phase 2)
3. **Auto-update:** do you want it? If yes, you need a GitHub repo for releases. (Phases 2 and 8)
4. **Languages:** English only, or also Gujarati or Hindi? Drop Chinese?
5. **Folder names:** are `apps/ds-app` and `packages/ds-sidecar` fine?
