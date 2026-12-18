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

/// Si la pantalla de carga o la interfaz nunca avisan, la app se muestra igual tras este tiempo.
const SPLASH_MAX: std::time::Duration = std::time::Duration::from_secs(10);

/// Qué falta para mostrar la ventana principal: que la interfaz cargue y que
/// la animación de la pantalla de carga termine.
#[derive(Default)]
struct Startup {
    ui_ready: bool,
    splash_done: bool,
}

/// Cierra la pantalla de carga y muestra la ventana principal (una sola vez).
fn show_main(app: &tauri::AppHandle) {
    use tauri::Manager;
    if let Some(main) = app.get_webview_window("main") {
        if !main.is_visible().unwrap_or(false) {
            let _ = main.show();
            let _ = main.set_focus();
        }
    }
    if let Some(splash) = app.get_webview_window("splash") {
        let _ = splash.close();
    }
}

/// Marca un paso del arranque y, si ya están los dos, muestra la app.
fn startup_step(app: &tauri::AppHandle, state: &std::sync::Mutex<Startup>, ui: bool) {
    let ready = {
        let mut s = state.lock().unwrap_or_else(|e| e.into_inner());
        if ui {
            s.ui_ready = true;
        } else {
            s.splash_done = true;
        }
        s.ui_ready && s.splash_done
    };
    if ready {
        show_main(app);
    }
}

/// La interfaz principal terminó de cargar.
#[tauri::command]
fn app_ready(app: tauri::AppHandle, state: tauri::State<'_, std::sync::Mutex<Startup>>) {
    startup_step(&app, &state, true);
}

/// La animación de la pantalla de carga terminó.
#[tauri::command]
fn splash_done(app: tauri::AppHandle, state: tauri::State<'_, std::sync::Mutex<Startup>>) {
    startup_step(&app, &state, false);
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
        .manage(std::sync::Mutex::new(Startup::default()))
        .setup(|app| {
            // Respaldo: si la interfaz no avisa, la ventana principal aparece igual.
            let handle = app.handle().clone();
            std::thread::spawn(move || {
                std::thread::sleep(SPLASH_MAX);
                let h = handle.clone();
                let _ = handle.run_on_main_thread(move || show_main(&h));
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            write_file,
            read_text,
            updates_enabled,
            open_manual,
            app_ready,
            splash_done
        ])
        .run(tauri::generate_context!())
        .expect("no se pudo iniciar Text to Tile");
}
