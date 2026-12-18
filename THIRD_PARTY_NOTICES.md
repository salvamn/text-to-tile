# Avisos de terceros

[English](THIRD_PARTY_NOTICES.en.md) · **Español**

Text to Tile está hecho por [Cleridor](https://cleridor.cl) y usa los siguientes componentes de terceros. Cada uno se rige por su propia licencia; la [licencia de Text to Tile](LICENSE) no limita los derechos que estas licencias te otorgan.

## Aplicación de escritorio

| Componente | Uso | Licencia |
|---|---|---|
| [Tauri](https://tauri.app) (`tauri`, `tauri-build`) | Ventana nativa y empaquetado de los instaladores | MIT o Apache-2.0 |
| [tauri-plugin-dialog](https://github.com/tauri-apps/plugins-workspace) | Diálogos nativos de «Guardar» y «Abrir» | MIT o Apache-2.0 |
| [tauri-plugin-opener](https://github.com/tauri-apps/plugins-workspace) | Abrir enlaces en el navegador del sistema | MIT o Apache-2.0 |
| [tauri-plugin-updater](https://github.com/tauri-apps/plugins-workspace) | Actualizaciones automáticas | MIT o Apache-2.0 |
| [tauri-plugin-process](https://github.com/tauri-apps/plugins-workspace) | Reiniciar la app después de actualizar | MIT o Apache-2.0 |
| [@tauri-apps/cli](https://github.com/tauri-apps/tauri) | Herramienta de compilación (solo desarrollo) | MIT o Apache-2.0 |

Las bibliotecas de Rust de las que dependen Tauri y sus plugins se descargan al compilar y usan, en su gran mayoría, licencias MIT, Apache-2.0 o similares. Para ver la lista completa con sus licencias puedes ejecutar `cargo tree` o una herramienta como `cargo-about` dentro de `src-tauri/`.

## Íconos

Los íconos de la interfaz son un subconjunto de [Lucide](https://lucide.dev) v1.94.0, incluido en `src/icons.js`.

- Licencia: ISC — Copyright (c) 2026 Lucide Icons and Contributors. Se permite usar, copiar, modificar y distribuir con o sin costo, siempre que se mantenga este aviso.

## Fuentes tipográficas

Incluidas en `src/fonts/` (versión para alfabeto latino):

| Fuente | Autoría | Licencia |
|---|---|---|
| Figtree (400, 600, 800) | The Figtree Project Authors — <https://github.com/erikdkennedy/figtree> | [SIL Open Font License 1.1](src/fonts/OFL-Figtree.txt) |
| JetBrains Mono (500, 700) | The JetBrains Mono Project Authors — <https://github.com/JetBrains/JetBrainsMono> | [SIL Open Font License 1.1](src/fonts/OFL-JetBrainsMono.txt) |

Los archivos `.woff2` provienen de los paquetes [@fontsource/figtree](https://fontsource.org/fonts/figtree) y [@fontsource/jetbrains-mono](https://fontsource.org/fonts/jetbrains-mono) 5.3.1.

## Paletas de colores

Las paletas «PICO-8», «Sweetie 16» y «Endesga 32» que trae la herramienta reproducen los valores de color publicados en [Lospec](https://lospec.com/palette-list). Sus nombres pertenecen a sus respectivos autores:

- **PICO-8** — paleta de la consola de fantasía PICO-8, de Lexaloffle Games.
- **Sweetie 16** — creada por GrafxKid.
- **Endesga 32** — creada por Endesga.

## Marcas

«Text to Tile», «Cleridor» y sus logotipos son marcas de Cleridor. Godot, LDtk, Tiled, Flame y Flutter son marcas de sus respectivos dueños; se mencionan solo para indicar compatibilidad.
