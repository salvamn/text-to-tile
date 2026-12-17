// Text to Tile — Hecho por Cleridor (https://cleridor.cl)
// Evita que se abra una consola extra en Windows en las versiones finales.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    text_to_tile_lib::run()
}
