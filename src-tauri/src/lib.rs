//! Text to Tile — Hecho por Cleridor (https://cleridor.cl)
//! © 2026 Cleridor. Licencia de código disponible: ver el archivo LICENSE.
//!
//! La interfaz completa vive en `src/` (HTML + JavaScript). Aquí solo hay lo que
//! el navegador no puede hacer por sí mismo: escribir y leer los archivos que la
//! persona elige en los diálogos nativos de guardar y abrir, y avisar si las
//! actualizaciones automáticas están listas.

use std::fs;

/// Escribe en disco un archivo exportado (PNG, JSON, ZIP…) en la ruta que la
/// persona eligió en el diálogo «Guardar como».
#[tauri::command]
fn write_file(path: String, data: Vec<u8>) -> Result<(), String> {
    fs::write(&path, data).map_err(|e| format!("{path}: {e}"))
}

/// Lee un proyecto `.json` que la persona eligió en el diálogo «Abrir».
#[tauri::command]
fn read_text(path: String) -> Result<String, String> {
    fs::read_to_string(&path).map_err(|e| format!("{path}: {e}"))
}

/// Abre el manual en PDF que viene dentro del instalador, con el lector de PDF
/// del sistema. `en` elige la versión en inglés.
#[tauri::command]
fn open_manual(app: tauri::AppHandle, en: bool) -> Result<(), String> {
    use tauri::Manager;
    use tauri_plugin_opener::OpenerExt;
    let file = if en {
        "manual/Text-to-Tile-Manual-en.pdf"
    } else {
        "manual/Manual-Text-to-Tile.pdf"
    };
    let path = app
        .path()
        .resolve(file, tauri::path::BaseDirectory::Resource)
        .map_err(|e| e.to_string())?;
    app.opener()
        .open_path(path.to_string_lossy(), None::<&str>)
        .map_err(|e| e.to_string())
}

/// Dice si las actualizaciones automáticas están configuradas: hace falta la
/// clave pública en `plugins.updater.pubkey` de `tauri.conf.json`. Mientras esté
/// vacía, la app no busca versiones nuevas.
#[tauri::command]
fn updates_enabled(app: tauri::AppHandle) -> bool {
    app.config()
        .plugins
        .0
        .get("updater")
        .and_then(|u| u.get("pubkey"))
        .and_then(|k| k.as_str())
        .is_some_and(|k| !k.trim().is_empty())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init());
    #[cfg(desktop)]
    let builder = builder
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init());
    builder
        .invoke_handler(tauri::generate_handler![
            write_file,
            read_text,
            updates_enabled,
            open_manual
        ])
        .run(tauri::generate_context!())
        .expect("no se pudo iniciar Text to Tile");
}
