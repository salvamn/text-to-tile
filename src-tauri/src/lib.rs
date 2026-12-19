//! Text to Tile — Hecho por Cleridor (https://cleridor.cl)
//! © 2026 Cleridor. Licencia de código disponible: ver el archivo LICENSE.
//!
//! La interfaz completa vive en `src/` (HTML + JavaScript). Aquí solo hay lo que
//! el navegador no puede hacer por sí mismo: escribir y leer los archivos que la
//! persona elige en los diálogos nativos de guardar y abrir, guardar los
//! proyectos en Documentos › Text to Tile, y avisar si las actualizaciones
//! automáticas están listas.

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

/* ---------- proyectos: una carpeta por proyecto en Documentos › Text to Tile ---------- */

const PROJECT_FILE: &str = "proyecto.json";
const INFO_FILE: &str = "info.json";

/// Carpetas donde pueden estar los proyectos, en orden: Documentos › Text to Tile
/// y, de respaldo, la carpeta de datos de la app. El respaldo se usa cuando Windows
/// no deja escribir en Documentos (por ejemplo, con el «Acceso controlado a carpetas»
/// de Windows Defender o con Documentos dentro de OneDrive).
fn candidate_roots(app: &tauri::AppHandle) -> Vec<std::path::PathBuf> {
    use tauri::Manager;
    let mut out = Vec::new();
    // en Linux sin carpetas de usuario configuradas, se usa ~/Documents
    if let Ok(docs) = app
        .path()
        .document_dir()
        .or_else(|_| app.path().home_dir().map(|h| h.join("Documents")))
    {
        out.push(docs.join("Text to Tile"));
    }
    if let Ok(data) = app.path().app_data_dir() {
        out.push(data.join("Proyectos"));
    }
    out
}

/// ¿Se puede crear la carpeta y escribir en ella? Se prueba con un archivo de verdad,
/// porque algunas protecciones dejan crear la carpeta pero no escribir dentro.
fn writable(dir: &std::path::Path) -> bool {
    if fs::create_dir_all(dir).is_err() {
        return false;
    }
    let probe = dir.join(".prueba-de-escritura");
    let ok = fs::write(&probe, b"ok").is_ok();
    let _ = fs::remove_file(&probe);
    ok
}

static ROOT: std::sync::Mutex<Option<std::path::PathBuf>> = std::sync::Mutex::new(None);

/// Archivo donde la app recuerda que Documentos estaba bloqueado, para no volver a
/// intentar escribir ahí en cada inicio (Windows Defender avisa con cada intento).
fn fallback_marker(app: &tauri::AppHandle) -> Option<std::path::PathBuf> {
    use tauri::Manager;
    app.path()
        .app_data_dir()
        .ok()
        .map(|d| d.join("usar-carpeta-de-respaldo"))
}

/// Carpeta donde se guardan los proyectos nuevos: la primera de la lista en la que
/// se puede escribir. Se elige una vez por sesión; si fue la de respaldo, se recuerda.
fn projects_root(app: &tauri::AppHandle) -> Result<std::path::PathBuf, String> {
    let mut cache = ROOT.lock().map_err(|e| e.to_string())?;
    if let Some(root) = cache.as_ref() {
        return Ok(root.clone());
    }
    let roots = candidate_roots(app);
    let marker = fallback_marker(app);
    let remembered = marker.as_ref().is_some_and(|m| m.is_file());
    let order: Vec<&std::path::PathBuf> = if remembered {
        roots.iter().rev().collect()
    } else {
        roots.iter().collect()
    };
    let Some(root) = order.into_iter().find(|r| writable(r)).cloned() else {
        return Err(format!(
            "no se puede escribir en ninguna carpeta de proyectos ({})",
            roots
                .iter()
                .map(|r| r.display().to_string())
                .collect::<Vec<_>>()
                .join(" · ")
        ));
    };
    if let Some(m) = marker {
        if roots.first() != Some(&root) {
            let _ = fs::write(
                &m,
                b"Documentos estaba bloqueado: los proyectos se guardan en la carpeta Proyectos.\n",
            );
        } else if remembered {
            let _ = fs::remove_file(&m);
        }
    }
    *cache = Some(root.clone());
    Ok(root)
}

/// Vuelve a intentar guardar en Documentos (por ejemplo, después de permitir la app
/// en Windows Defender). Devuelve la carpeta que queda en uso.
#[tauri::command]
fn projects_retry_documents(app: tauri::AppHandle) -> Result<String, String> {
    if let Some(m) = fallback_marker(&app) {
        let _ = fs::remove_file(m);
    }
    *ROOT.lock().map_err(|e| e.to_string())? = None;
    Ok(projects_root(&app)?.to_string_lossy().into_owned())
}

/// ¿Los proyectos nuevos van a la carpeta de respaldo?
#[tauri::command]
fn projects_using_fallback(app: tauri::AppHandle) -> Result<bool, String> {
    let root = projects_root(&app)?;
    Ok(candidate_roots(&app).first() != Some(&root))
}

/// El nombre de la carpeta de un proyecto no puede salir de la carpeta de
/// proyectos: nada de separadores, «..» ni nombres que empiecen con punto.
fn check_id(id: &str) -> Result<(), String> {
    let bad = id.trim().is_empty()
        || id.starts_with('.')
        || id.chars().any(|c| {
            matches!(c, '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|') || c.is_control()
        });
    if bad {
        Err(format!("nombre de carpeta no válido: {id}"))
    } else {
        Ok(())
    }
}

/// Carpeta de un proyecto que ya existe, esté en Documentos o en el respaldo.
fn find_project(app: &tauri::AppHandle, id: &str) -> Result<Option<std::path::PathBuf>, String> {
    check_id(id)?;
    Ok(candidate_roots(app)
        .into_iter()
        .map(|r| r.join(id))
        .find(|p| p.join(PROJECT_FILE).is_file()))
}

/// Escribe un archivo pasando por uno temporal, para no dejarlo a medias si algo falla.
fn write_atomic(path: &std::path::Path, text: &str) -> Result<(), String> {
    let tmp = path.with_extension("tmp");
    fs::write(&tmp, text).map_err(|e| format!("{}: {e}", tmp.display()))?;
    fs::rename(&tmp, path).map_err(|e| format!("{}: {e}", path.display()))
}

/// Ruta de la carpeta de proyectos, para mostrarla en la ventana «Nuevo proyecto».
#[tauri::command]
fn projects_dir(app: tauri::AppHandle) -> Result<String, String> {
    Ok(projects_root(&app)?.to_string_lossy().into_owned())
}

/// Lista los proyectos de todas las carpetas: el `info.json` de cada uno (nombre,
/// fecha, miniatura…) con el nombre de su carpeta en `id`.
#[tauri::command]
fn projects_list(app: tauri::AppHandle) -> Result<Vec<serde_json::Value>, String> {
    let mut out = Vec::new();
    let mut seen = std::collections::HashSet::new();
    for root in candidate_roots(&app) {
        let Ok(entries) = fs::read_dir(&root) else {
            continue;
        };
        for entry in entries.flatten() {
            let path = entry.path();
            if !path.is_dir() || !path.join(PROJECT_FILE).is_file() {
                continue;
            }
            let id = entry.file_name().to_string_lossy().into_owned();
            if !seen.insert(id.to_lowercase()) {
                continue;
            }
            let mut info = fs::read_to_string(path.join(INFO_FILE))
                .ok()
                .and_then(|t| serde_json::from_str::<serde_json::Value>(&t).ok())
                .filter(|v| v.is_object())
                .unwrap_or_else(|| serde_json::json!({ "name": id }));
            if let Some(obj) = info.as_object_mut() {
                obj.insert("id".into(), serde_json::Value::String(id));
            }
            out.push(info);
        }
    }
    Ok(out)
}

/// Lee el proyecto completo.
#[tauri::command]
fn project_read(app: tauri::AppHandle, id: String) -> Result<String, String> {
    let dir = find_project(&app, &id)?.ok_or_else(|| format!("no existe el proyecto {id}"))?;
    let path = dir.join(PROJECT_FILE);
    fs::read_to_string(&path).map_err(|e| format!("{}: {e}", path.display()))
}

/// Guarda el proyecto y su ficha (`info.json`) donde ya está, o en la carpeta de
/// proyectos si es nuevo.
#[tauri::command]
fn project_write(
    app: tauri::AppHandle,
    id: String,
    data: String,
    info: String,
) -> Result<(), String> {
    let dir = match find_project(&app, &id)? {
        Some(d) => d,
        None => projects_root(&app)?.join(&id),
    };
    fs::create_dir_all(&dir).map_err(|e| format!("{}: {e}", dir.display()))?;
    write_atomic(&dir.join(PROJECT_FILE), &data)?;
    write_atomic(&dir.join(INFO_FILE), &info)
}

/// Borra la carpeta del proyecto (la interfaz pide confirmación antes).
#[tauri::command]
fn project_delete(app: tauri::AppHandle, id: String) -> Result<(), String> {
    if let Some(dir) = find_project(&app, &id)? {
        fs::remove_dir_all(&dir).map_err(|e| format!("{}: {e}", dir.display()))?;
    }
    Ok(())
}

/// Cambia el nombre de la carpeta de un proyecto. Falla si ya existe otra con ese nombre.
#[tauri::command]
fn project_rename(app: tauri::AppHandle, id: String, new_id: String) -> Result<(), String> {
    check_id(&new_id)?;
    if id == new_id {
        return Ok(());
    }
    let from = find_project(&app, &id)?.ok_or_else(|| format!("no existe el proyecto {id}"))?;
    let to = from.with_file_name(&new_id);
    // en Windows los nombres no distinguen mayúsculas: solo cambiar mayúsculas es válido
    if to.exists() && !id.eq_ignore_ascii_case(&new_id) {
        return Err(format!("ya existe un proyecto llamado {new_id}"));
    }
    fs::rename(&from, &to).map_err(|e| format!("{}: {e}", to.display()))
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
            splash_done,
            projects_dir,
            projects_list,
            project_read,
            project_write,
            project_delete,
            project_rename,
            projects_retry_documents,
            projects_using_fallback
        ])
        .run(tauri::generate_context!())
        .expect("no se pudo iniciar Text to Tile");
}
