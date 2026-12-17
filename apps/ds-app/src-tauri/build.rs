use std::{
    env, fs,
    path::{Path, PathBuf},
};

fn main() {
    tauri_build::build();
    copy_dev_files();
}

/// tauri-build 2.2 finds the target folder by going three folders up from
/// OUT_DIR. Newer Cargo versions put OUT_DIR one folder deeper
/// (`target/debug/build/<crate>/<hash>/out`), so the resources and the sidecar
/// land in `target/debug/build/` instead of next to the app exe. In `tauri dev`
/// the app then can't find `settings.default.json` or the sidecar. Copy them to
/// the right folder ourselves. Release bundles are not affected: the bundler
/// copies these files on its own.
fn copy_dev_files() {
    let Some(target_dir) = target_dir() else {
        return;
    };
    let manifest_dir = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap());

    let resources = manifest_dir.join("resources");
    println!("cargo:rerun-if-changed={}", resources.display());
    copy_dir(&resources, &target_dir.join("resources"));

    let triple = env::var("TARGET").unwrap();
    let ext = if triple.contains("windows") { ".exe" } else { "" };
    let sidecar = manifest_dir.join(format!("binaries/ds-sidecar-{triple}{ext}"));
    println!("cargo:rerun-if-changed={}", sidecar.display());
    if sidecar.exists() {
        let _ = fs::copy(&sidecar, target_dir.join(format!("ds-sidecar{ext}")));
    }
}

/// The profile folder (for example `target/debug`): the parent of the `build`
/// folder that OUT_DIR sits in.
fn target_dir() -> Option<PathBuf> {
    let out_dir = PathBuf::from(env::var("OUT_DIR").ok()?);
    out_dir
        .ancestors()
        .find(|p| p.file_name().is_some_and(|n| n == "build"))
        .and_then(Path::parent)
        .map(Path::to_path_buf)
}

fn copy_dir(src: &Path, dst: &Path) {
    let Ok(entries) = fs::read_dir(src) else {
        return;
    };
    let _ = fs::create_dir_all(dst);
    for entry in entries.flatten() {
        let path = entry.path();
        let target = dst.join(entry.file_name());
        if path.is_dir() {
            copy_dir(&path, &target);
        } else {
            let _ = fs::copy(&path, &target);
        }
    }
}
