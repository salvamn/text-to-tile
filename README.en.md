<div align="center">

<img src="docs/img/icono.png" alt="Text to Tile icon" width="112">

# Text to Tile

**Create pixel art tiles and tilesets by typing letters and picking colors.**<br>
Made for game makers who can't draw.

[![Version](https://img.shields.io/github/v/release/salvamn/text-to-tile?include_prereleases&label=version&color=1d6f99)](https://github.com/salvamn/text-to-tile/releases)
![Platforms](https://img.shields.io/badge/Windows%20%7C%20macOS%20%7C%20Linux-1f222b)
[![License](https://img.shields.io/badge/license-source%20available-2a9d8f)](LICENSE)

<a href="https://cleridor.cl"><img src="docs/img/cleridor-simbolo.png" alt="Cleridor logo" height="44"></a><br>
<sub>Made by <a href="https://cleridor.cl"><b>Cleridor</b></a> · cleridor.cl</sub>

**English** · [Español](README.md)

</div>

<br>

![Text to Tile: canvas, text map, preview and tileset tray](docs/img/screenshot-tile.png)

## What is it?

In Text to Tile a tile is written as text: **each letter is a color** of your palette and the dot `.` is transparent.

```text
Row  0: . . L . . . . L L . . . . L . .
Row  1: . L M L . . L M M L . . L M L .
Row  2: L M M M L L M M S M L L M M M L
```

Paste the map and it paints itself. Touch it up by hand and the text updates itself. Check that the tile repeats without seams, save it to the tray and export a tileset ready for your game engine.

The app is in **Spanish and English**: switch languages from the selector in the top-right corner.

## Features

- **Live text and canvas:** what you type gets painted and what you paint gets written.
- **Palettes with letters:** several palettes for the same drawing (forest, snow, cave…) and known palettes such as PICO-8, Sweetie 16 and Endesga 32.
- **Drawing tools:** pencil, eraser, fill, eyedropper, line, rectangle, mirror, wrap-around shift and flip.
- **Tiled preview** in 3×3 and 1×3 to check that the edges fit.
- **Tileset tray:** build the tile sheet with no margins, in as many columns as you want.
- **Scene view:** place tiles and build a test level.
- **Animation:** several frames per tile, onion skin and animated tiles.
- **Random variants** so a long floor doesn't look repetitive.
- **Find and replace letters** in the current frame, in the animation or in the whole tray.
- **Export:** actual-size or scaled PNG with no blur, tileset PNG and a **Flame / Tiled** package (`.tmx` + `.tsx` + PNG). The whole project is saved as `.json`.
- **Sample project** with 6 forest ground pieces and a getting started guide.

![Scene view with forest ground pieces](docs/img/screenshot-scene.png)

## Download

Download the installer from **[Releases](https://github.com/salvamn/text-to-tile/releases)**:

| System | File |
|---|---|
| Windows 10 / 11 | `Text to Tile_x.y.z_x64-setup.exe` (recommended) or `.msi` |
| macOS | `.dmg` |
| Linux | `.AppImage` or `.deb` |

> [!NOTE]
> The installers are not digitally signed yet. On Windows a SmartScreen warning may appear: click **“More info” → “Run anyway”**.

Text to Tile works offline. Your work is saved automatically on your computer; use **Save .json** to keep a copy of your project.

## Getting started

1. **Pick the colors** in the left column: each color has a letter.
2. **Type or paste the letter map** in “Text map”. With “Live” on, it is painted when you stop typing.
3. **Touch up by hand** on the canvas: click paints, right click erases, <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes.
4. **Check the preview** in 3×3 or 1×3 to see whether the tile fits without seams.
5. **Save the tile to the tray** and build a level in the **Scene** tab.
6. **Export** from the **Export** tab.

### Using the tileset in your game

| Engine | What to export |
|---|---|
| Godot, LDtk, Tiled | **Tileset PNG**, with cells the same size as your tile (for example 16×16). The number of each tile in the tray is its index. |
| Flutter + Flame | **Flame/Tiled package (.zip)**: the PNG goes in `assets/images/`; the `.tmx` and `.tsx` in `assets/tiles/`. |

```dart
final map = await TiledComponent.load('my_map.tmx', Vector2(16, 16));
world.add(map);
```

### Keyboard shortcuts

| Key | Action |
|---|---|
| <kbd>B</kbd> <kbd>E</kbd> <kbd>G</kbd> <kbd>I</kbd> | Pencil, eraser, fill, eyedropper |
| <kbd>L</kbd> <kbd>R</kbd> | Line, rectangle |
| <kbd>M</kbd> <kbd>N</kbd> | Horizontal mirror, vertical mirror |
| <kbd>1</kbd>–<kbd>9</kbd> / <kbd>0</kbd> | Pick color / transparent |
| <kbd>[</kbd> <kbd>]</kbd> | Previous / next palette |
| <kbd>,</kbd> <kbd>.</kbd> | Previous / next animation frame |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Undo / redo |

## Development

Text to Tile is a desktop app built with **[Tauri 2](https://tauri.app)**. The whole interface is plain HTML, CSS and JavaScript with no build step (`src/`). The Rust part (`src-tauri/`) only adds the native window and the save and open dialogs.

### Requirements

- [Node.js](https://nodejs.org) 20 or later
- [Rust](https://rustup.rs) (stable channel)
- On Windows: [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) and WebView2, already included in Windows 10 and 11
- More details per system in the [Tauri prerequisites guide](https://v2.tauri.app/start/prerequisites/)

### Commands (PowerShell)

```powershell
git clone https://github.com/salvamn/text-to-tile.git
cd text-to-tile
npm install

# Open the app in development mode (reloads when you save changes)
npm run dev

# Build the installers in src-tauri\target\release\bundle\
npm run build
```

You can also open `src/index.html` directly in a browser to try the interface without building anything. In that mode, files are downloaded to your Downloads folder.

### Translations

The interface is written in Spanish. `src/i18n.js` holds the English dictionary and translates every visible text when English is selected. To add a new text, add it to `EN` (fixed text) or to `PATTERNS` (text with numbers or names, where `⟨⟩` marks what changes and `$1`, `$2`… the same values in English).

### Structure

```text
text-to-tile/
├─ src/                  Interface (plain HTML, CSS and JavaScript)
│  ├─ index.html
│  ├─ app.js
│  ├─ i18n.js            English translation
│  ├─ fonts/             Figtree and JetBrains Mono (OFL 1.1)
│  └─ img/               Icon and Cleridor logo
├─ src-tauri/            Desktop app (Rust + Tauri 2)
│  ├─ src/lib.rs         Commands to save and open files
│  ├─ capabilities/      Window permissions
│  ├─ icons/             Icons generated with "npm run icon"
│  └─ tauri.conf.json    Name, version and installers
├─ assets/app-icon.png   Original icon (1024×1024)
├─ docs/img/             Screenshots and README images
└─ .github/workflows/    Installer builds on GitHub Actions
```

### Releasing a version

1. Bump the version in `package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json` and `APP_VERSION` in `src/app.js`.
2. Write the changes in [CHANGELOG.en.md](CHANGELOG.en.md) and [CHANGELOG.md](CHANGELOG.md).
3. Create the tag and push it:

   ```powershell
   git tag v0.1.0
   git push origin v0.1.0
   ```

4. GitHub Actions builds the Windows, macOS and Linux installers and creates a **draft release**. Review it and publish it from the Releases tab.

Every push to a branch also builds the Windows installer and leaves it as an artifact in the **Actions** tab.

## Contributing

Improvements are welcome! Read [CONTRIBUTING.en.md](CONTRIBUTING.en.md) before opening a pull request.

## License

Text to Tile is released under the **[Cleridor Source-Available License](LICENSE)** (the Spanish text prevails; an English translation is included in the same file):

| ✅ You can | ❌ You can't (without written permission) |
|---|---|
| Download and use the app for free, also for commercial games | Redistribute, sell or publish the app or modified versions |
| Use the tiles and tilesets you create however you like: they are yours | Present it as your own or remove authorship notices |
| Read the code, fork it and propose improvements through pull requests | Use the names “Text to Tile” or “Cleridor” or their logos |

Third-party components (Tauri, fonts, palettes) are governed by their own licenses: see [THIRD_PARTY_NOTICES.en.md](THIRD_PARTY_NOTICES.en.md).

---

<div align="center">
<a href="https://cleridor.cl"><img src="docs/img/cleridor-simbolo.png" alt="Cleridor" height="36"></a><br>
<sub>© 2026 <a href="https://cleridor.cl">Cleridor</a> · contacto@cleridor.cl</sub>
</div>
