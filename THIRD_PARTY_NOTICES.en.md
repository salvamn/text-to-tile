# Third-party notices

**English** · [Español](THIRD_PARTY_NOTICES.md)

Text to Tile is made by [Cleridor](https://cleridor.cl) and uses the following third-party components. Each one is governed by its own license; the [Text to Tile license](LICENSE) does not limit the rights these licenses give you.

## Desktop app

| Component | Use | License |
|---|---|---|
| [Tauri](https://tauri.app) (`tauri`, `tauri-build`) | Native window and installer packaging | MIT or Apache-2.0 |
| [tauri-plugin-dialog](https://github.com/tauri-apps/plugins-workspace) | Native “Save” and “Open” dialogs | MIT or Apache-2.0 |
| [tauri-plugin-opener](https://github.com/tauri-apps/plugins-workspace) | Opening links in the system browser | MIT or Apache-2.0 |
| [tauri-plugin-updater](https://github.com/tauri-apps/plugins-workspace) | Automatic updates | MIT or Apache-2.0 |
| [tauri-plugin-process](https://github.com/tauri-apps/plugins-workspace) | Restarting the app after updating | MIT or Apache-2.0 |
| [@tauri-apps/cli](https://github.com/tauri-apps/tauri) | Build tool (development only) | MIT or Apache-2.0 |

The Rust libraries that Tauri and its plugins depend on are downloaded at build time and mostly use MIT, Apache-2.0 or similar licenses. To see the full list with their licenses, run `cargo tree` or a tool such as `cargo-about` inside `src-tauri/`.

## Icons

The interface icons are a subset of [Lucide](https://lucide.dev) v1.94.0, included in `src/icons.js`.

- License: ISC — Copyright (c) 2026 Lucide Icons and Contributors. Use, copying, modification and distribution with or without fee are permitted, provided this notice is kept.

## Fonts

Included in `src/fonts/` (Latin subset):

| Font | Authors | License |
|---|---|---|
| Figtree (400, 600, 800) | The Figtree Project Authors — <https://github.com/erikdkennedy/figtree> | [SIL Open Font License 1.1](src/fonts/OFL-Figtree.txt) |
| JetBrains Mono (500, 700) | The JetBrains Mono Project Authors — <https://github.com/JetBrains/JetBrainsMono> | [SIL Open Font License 1.1](src/fonts/OFL-JetBrainsMono.txt) |

The `.woff2` files come from the [@fontsource/figtree](https://fontsource.org/fonts/figtree) and [@fontsource/jetbrains-mono](https://fontsource.org/fonts/jetbrains-mono) 5.3.1 packages.

## Color palettes

The “PICO-8”, “Sweetie 16” and “Endesga 32” palettes included in the tool reproduce the color values published on [Lospec](https://lospec.com/palette-list). Their names belong to their respective authors:

- **PICO-8** — palette of the PICO-8 fantasy console, by Lexaloffle Games.
- **Sweetie 16** — created by GrafxKid.
- **Endesga 32** — created by Endesga.

## Trademarks

“Text to Tile”, “Cleridor” and their logos are trademarks of Cleridor. Godot, LDtk, Tiled, Flame and Flutter are trademarks of their respective owners; they are mentioned only to indicate compatibility.
