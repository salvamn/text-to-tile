//! Text to Tile — Hecho por Cleridor (https://cleridor.cl)
//! © 2026 Cleridor. Licencia de código disponible: ver el archivo LICENSE.
//!
//! La interfaz completa vive en `src/` (HTML + JavaScript). Aquí solo hay lo que
//! el navegador no puede hacer por sí mismo: escribir y leer los archivos que la
//! persona elige en los diálogos nativos de guardar y abrir.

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

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![write_file, read_text])
        .run(tauri::generate_context!())
        .expect("no se pudo iniciar Text to Tile");
}
