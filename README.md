<p align="center">
  <img src="./brand/ds-logo.svg" alt="DS Compression" width="96" />
</p>

<h1 align="center">DS Compression</h1>

<p align="center">
  Photo compression and conversion for studios, by
  <a href="https://shivam-dynamic.vercel.app/">Shivam Dynamic</a>.
</p>

---

DS Compression turns camera photos into small, phone-ready images in batches, without touching the
originals. It runs fully on your PC; online compression through TinyPNG is optional.

- **Batch compression:** drop files or whole folders and process thousands of photos at once.
- **Formats:** JPEG, PNG, WebP, AVIF, TIFF, GIF and SVG, with conversion between them.
- **Resize and watermark:** fit to a size, and add a text or logo watermark.
- **Watch folder:** new photos added to a folder are compressed automatically.
- **Safe output:** save next to the original with a suffix, or into another folder.

Coming next (see [PLAN.md](./PLAN.md)): compress to a target size in KB or MB, RAW and HEIC to JPEG,
and one-click studio presets.

**Platform:** Windows 10/11 (x64).

## Development (Windows)

**Requirements:** Node.js 20+, pnpm 9, Rust (stable, MSVC), Visual Studio Build Tools with the
"Desktop development with C++" workload, and the Microsoft Edge WebView2 Runtime.

```powershell
# 1. App dependencies (pnpm workspace: apps/*)
pnpm install

# 2. Sidecar: installed with npm and its own package-lock.json, then packed into one exe
cd packages/ds-sidecar
npm install --cpu x64
npm run build-sea:win-x64
New-Item -ItemType Directory -Force ..\..\apps\ds-app\src-tauri\binaries
Copy-Item .\bin\ds-sidecar-x86_64-pc-windows-msvc.exe ..\..\apps\ds-app\src-tauri\binaries\
cd ..\..

# 3. Run the app
pnpm dev-app
```

`pnpm dev-app` starts the bundled sidecar exe from `src-tauri/binaries/`, so rebuild it (step 2) after changing sidecar code. To work on the sidecar with live reload instead, run `pnpm dev-sidecar:server` (port 3000) in one terminal and start the app with `DS_DEV_SIDECAR=1` in another.

### Project layout

| Folder | What |
|---|---|
| `apps/ds-app` | Desktop app: React + Vite UI (`src`) and Tauri 2 / Rust shell (`src-tauri`) |
| `packages/ds-sidecar` | Local Node service that does the image work (sharp, oxipng, svgo) |
| `brand` | Logo source; app icons are generated from it with `pnpm tauri icon` |

## License and credits

DS Compression is a modified version of **[PicSharp](https://github.com/AkiraBit/PicSharp)** by
AkiraBit, and like PicSharp it is licensed under the **GNU Affero General Public License v3.0**; see
[LICENSE](./LICENSE). Changes © 2026 Shivam Dynamic.

If you distribute DS Compression, or a version you modified, you must make its complete source code
available under the same license.
