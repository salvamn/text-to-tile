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

### [Download for Windows (setup.exe)](https://github.com/salvamn/text-to-tile/releases/latest/download/Text-to-Tile-setup.exe)

<sub>Other platforms and versions: <a href="https://github.com/salvamn/text-to-tile/releases">Releases</a></sub>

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

- **Named projects:** when the app opens you see your projects with a thumbnail, sorted by the one you edited last. Each one saves itself while you work (in the installed app, in **Documents › Text to Tile**, one folder per project; if Windows does not allow writing there, for example because of Windows Defender folder protection or OneDrive, in the app data folder `%APPDATA%\cl.cleridor.texttotile\Proyectos`, and the **New project** window shows which one is used). The **⋯** button opens, renames, duplicates, exports or deletes them.
- **Light and materials:** the **Color | Light** switch shows the tile in grays by how light each color is, to check shape and contrast. **Materials** group the colors of one thing (grass, dirt, stone) from light to shadow; the app suggests them from the palette. In the Light view you paint by **light level** (keys 1–5), **Lighten** and **Darken** move one step within the material, and **Swap material** recolors while keeping the light.
- **More tools:** **Ellipse** (circles and ovals, filled or outline) and **Wrap around edges**: what you draw past one edge appears on the opposite one, so the tile tiles by itself.
- **Layers, reference and in-game view:** split shape, light and details into layers; put a semi-transparent reference image under the canvas; see the tile repeated at real size over a background.
- **Variants and seams:** group versions of a piece and the scene and terrain mix them for you; **Check seams** tests each tile and its variants in a strip and stacked, checks that the grass line sits at the same height at every join (Y rule), and **Mark seams** shows them in the scene.
- **Brushes and finishing:** shape brushes (leaf, clump, stone… and your own from a selection), dither, selective outline, color counter and pillow shading warning.
- **Objects and characters:** rock, bush, chest and crate recipes; **Cut into tiles** for big drawings (with a stamp for the scene); **Frame sheet** for animated characters; AI requests for objects and characters.
- **Just try:** a free workspace that is not in your projects; if you like what you made, **Save as project**.
- **Live text and canvas:** what you type gets painted and what you paint gets written.
- **Palettes with letters:** several palettes for the same drawing (forest, snow, cave…) and known palettes such as PICO-8, Sweetie 16 and Endesga 32.
- **Drawing tools:** pencil, eraser, fill, eyedropper, line, rectangle, mirror, wrap-around shift and flip.
- **Select, copy and paste** canvas areas (also between tiles), with <kbd>S</kbd>, <kbd>Ctrl</kbd>+<kbd>C</kbd>/<kbd>X</kbd>/<kbd>V</kbd> and <kbd>Del</kbd>.
- **Linked text and canvas:** hovering a pixel highlights its letter in the text, and moving the cursor in the text marks its pixel.
- **Tablet:** paint with your finger or pen; two fingers zoom and move around the canvas. Buttons get bigger on touch screens.
- **Tiled preview** in 3×3 and 1×3 to check that the edges fit.
- **Tileset tray:** build the tile sheet with no margins, in as many columns as you want. With **Lock** you mark the ones you need and **Delete unlocked** removes the rest. Thumbnail size S, M or L, and **Expand** to see it in a big window.
- **Terrain set:** from a single grass-topped ground tile, the 16 pieces to build levels are created (3×3 block, pillar, platform and single block). You choose which pieces to add with one click; if one is missing, the brush uses the closest one.
- **Scene view with terrain brush:** paint the level like squares on a grid and each cell picks its own piece: grass where there is air, edges, corners and interior. You can also place single tiles from the tray.
- **Scene with layers, stamps and levels:** a front layer to decorate on top of the background (exported as a second layer in the `.tmx`), **Make stamp** to save an area and repeat it, and **Generate level** to build a random platform level with your terrain set.
- **Animation:** several frames per tile, onion skin and animated tiles.
- **Random variants** so a long floor doesn't look repetitive.
- **Recipes:** one click creates grass-topped ground, grass, dirt, stone, brick, water, sand, wood, snow or lava tiles that tile without seams, in the colors of 6 biomes (forest, snow, desert, crystal cave, volcano and swamp).
- **Biome pack:** fills the tray with a full set of the biome (ground, dirt, stone, brick, water or lava, sand or wood and grass).
- **Shade and Outline:** add light at the top left, shadow at the bottom right and a dark border, with shades from your palette or new ones that match.
- **Check:** warns if the edges do not match, about stray pixels, nearly identical colors, low contrast or letters with no color, and cleans up stray pixels with one click.
- **Find and replace letters** in the current frame, in the animation or in the whole tray.
- **Export:** actual-size or scaled PNG with no blur, tileset PNG a **Flame / Tiled** package (`.tmx` + `.tsx` + PNG) and a **Godot 4 / LDtk** package (`TileSet` `.tres` + PNG). The whole project is saved as `.json`.
- **Import PNG image:** turns a drawing into letters, as one tile or cut into tiles for the tray (skipping empty and repeated ones), with its exact colors or matched to your palette. You can also drag the image onto the window.
- **Sample project** with 6 forest ground pieces and a getting started guide.

![Scene view with forest ground pieces](docs/img/screenshot-scene.png)

## Download

**Windows:** direct download of the latest version's installer → **[Text-to-Tile-setup.exe](https://github.com/salvamn/text-to-tile/releases/latest/download/Text-to-Tile-setup.exe)**

**Without installing anything:** use the web version at **[salvamn.github.io/text-to-tile](https://salvamn.github.io/text-to-tile/)**. Your work is saved in that browser and files are downloaded to your Downloads folder.

The installed app checks for new versions once a day and lets you know; you can also check in **About → Check for updates**.

For other platforms or older versions, go to **[Releases](https://github.com/salvamn/text-to-tile/releases)**:

| System | File |
|---|---|
| Windows 10 / 11 | `Text to Tile_x.y.z_x64-setup.exe` (recommended) or `.msi` |
| macOS | `.dmg` |
| Linux | `.AppImage` or `.deb` |

> [!NOTE]
> The installers are not digitally signed yet. On Windows a SmartScreen warning may appear: click **“More info” → “Run anyway”**.

Text to Tile works offline. Your work is saved automatically on your computer; use **Save .json** to keep a copy of your project.

## Getting started

> **Starting from zero?** Read the **[Text to Tile Manual (PDF)](docs/manual/Text-to-Tile-Manual-en.pdf)**: it explains everything in plain words, with a step-by-step tutorial, screenshots and a glossary of every technical word. It also comes inside the installer: open it with the **Manual (PDF)** button in the Guide, Shortcuts or About.

1. **Create a project** on the start screen: give it a name and pick the tile size and starting palette. If you only want to experiment, open **Just try**. **Projects**, at the top left, takes you back to the list.
1. **Pick the colors** in the left column: each color has a letter.
2. **Type or paste the letter map** in “Text map”. With “Live” on, it is painted when you stop typing. If you have a whole project as JSON, use **Open** or **Paste JSON** in the top bar.
3. **Touch up by hand** on the canvas: click paints, right click erases, <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes.
4. **Check the preview** in 3×3 or 1×3 to see whether the tile fits without seams.
5. **Save the tile to the tray**, or create a **terrain set** in the **Terrain** tab and paint a level in the **Scene** tab.
6. **Export** from the **Export** tab.

### Using the tileset in your game

| Engine | What to export |
|---|---|
| Godot 4 | **Godot 4 / LDtk package (.zip)**: copy the `tiles` folder into your project and load the `.tres` in a `TileMapLayer` node. |
| LDtk | **Godot 4 / LDtk package (.zip)** or **Tileset PNG**: the README has the steps to add it as a tileset. |
| Tiled and others | **Tileset PNG**, with cells the same size as your tile (for example 16×16). The number of each tile in the tray is its index. |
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
| <kbd>S</kbd> | Select; then <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd>, <kbd>Ctrl</kbd>+<kbd>A</kbd> and <kbd>Del</kbd> |
| <kbd>M</kbd> <kbd>N</kbd> | Horizontal mirror, vertical mirror |
| <kbd>1</kbd>–<kbd>9</kbd> / <kbd>0</kbd> | Pick color / transparent |
| <kbd>[</kbd> <kbd>]</kbd> | Previous / next palette |
| <kbd>,</kbd> <kbd>.</kbd> | Previous / next animation frame |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Undo / redo |
| <kbd>Ctrl</kbd>+<kbd>O</kbd> | Open a .json project |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | Paste a JSON project or a text map |
| <kbd>Ctrl</kbd>+<kbd>V</kbd> (outside text boxes) | Add the copied JSON tiles to the tray |

## Asking an AI for a tile

If you don't know which letters to use, you can ask an AI assistant (Claude, ChatGPT, Gemini…) for the map.

**The easy way: Ask an AI** (top bar). Type what you want (“grass with flowers”), choose whether you want one tile, a 9-piece **terrain set**, variants or an animation, and the app builds the request with your size and palette. Copy it into the AI and paste its answer with **I have the answer**. The tiles go straight to the tray.

Text to Tile understands the answer exactly as the AI gives it, even with text around it:

- **JSON** with `palette` and `tileset.tiles` (see [JSON project format](#json-project-format)).
- **Text maps**: the palette as lines `L = #A3C95B (moss light)`, and each tile after a `// name` line, with its rows `Fila 0: L L M …`. Each `// name` becomes one tile in the tray.

**By hand:** copy this template, change what is in brackets and paste the answer into **Text map**.

```text
I need a [16×16] pixel art tile for a 2D platformer, written as a text map
for the Text to Tile tool.

What I want: [describe the tile, for example "cave ground with blue moss on
top and small crystals between the rocks"].

Palette (use ONLY these letters):
L = #8FF0E4 (crystal light)
M = #3FB5B0 (crystal base)
S = #1F5D66 (crystal shadow)
P = #5D5670 (rock)
T = #2F2840 (dirt)
O = #15111F (dark)
. = transparent

Rules:
- Exactly [16] rows and [16] symbols per row, separated by one space.
- Each row starts with "Row N:", counting from 0.
- Light comes from the top left: light shades on top, dark ones below.
- Use at most 3 shades per material (light, mid and dark).
- It must repeat sideways without seams: column 15 has to continue
  into column 0.
- Return the map inside a code block, with no explanations.
```

**No palette yet?** Giving it one is optional: you can also ask it to propose one. Replace the “Palette” block of the template with this:

```text
Palette: propose one with [6] colors that match the theme. For each color
give me a single uppercase letter, its hex code and a name, like this:
L = #A3C95B (moss light)
Use "." for transparent. Return the palette before the map.
```

To load that palette into Text to Tile, paste the map first: each new letter shows up in red below the canvas with an **+ Add** button. Then, in the left column, type the hex code and the name the AI gave you for each letter. You can also create them one by one with **+ Add color**.

The answer will look like this, ready to paste:

```text
Row  0: . . L . . . . L L . . . . L . .
Row  1: . L M L . . L M M L . . L M L .
Row  2: L M M M L L M M S M L L M M M L
…
```

**Want it even faster?** Ask for the tile as a JSON project and paste it with **Paste JSON** (at the top of the app) or with <kbd>Ctrl</kbd>+<kbd>V</kbd> over the app: its tiles are **added to the tray** with their colors, without erasing what you already have, so you can paste piece by piece until the tileset is done. If a letter already exists with another color, Text to Tile gives it a free letter so nothing changes color. Pasted tiles must be the same size as the tray tiles. To open it as a new project, use **Replace project** in the paste window. Add this at the end of your request:

```text
Give me the result as Text to Tile JSON, in a code block, like this:
{
  "palette": [ {"symbol": "L", "hex": "#A3C95B", "name": "Moss light"} ],
  "map": [ "L L M . . .", "..." ]
}
"map" has one row per line of the tile, with the letters separated by spaces.
```

Text to Tile accepts the ```` ```json ```` block exactly as you copy it from the AI, rows with or without spaces, and works out the tile size from the map. If the JSON has an error, the paste window tells you which one. All fields, including how to build a full tileset, are in [JSON project format](#json-project-format).

**Tips**

- **Use your palette letters.** Copy into the template the letters and colors you already have in Text to Tile. If the AI makes up a letter, the tool marks it in red and offers to add it with one click.
- **Check the preview** in 1×3 or 3×3. If you see a seam, ask: *"fix the edges: column 15 must join column 0"*, or fix it yourself with “½ Center”.
- **Ask for pieces that fit together:** *"now make the left and right pieces of the same ground, with the outer edge closed with O"* or *"a wall that repeats downwards: row 15 must continue into row 0"*.
- **Give it an example:** paste the map of a tile you like (“Copy text” button) and ask for *"another tile in the same style, but with…"*.
- **Ask for animations:** *"3 versions of the same tile where the grass moves 1 pixel"*. Then paste each one into a new frame (**+ Frame**).

### JSON project format

It is the same format as **Save .json** and **Copy project as JSON**. To paste or open it, `map` is enough; everything else is optional.

**One tile:**

```json
{
  "palette": [
    {"symbol": "L", "hex": "#A3C95B", "name": "Moss light"},
    {"symbol": "M", "hex": "#5B8C3E", "name": "Moss"},
    {"symbol": "T", "hex": "#4B3621", "name": "Dirt"}
  ],
  "map": ["L L L L", "M M M M", "T T T T", "T T T T"]
}
```

**A full tileset:** add `tileset` with the tiles that go to the tray, in order. `map` is the tile left open on the canvas.

```json
{
  "palette": [
    {"symbol": "L", "hex": "#A3C95B", "name": "Moss light"},
    {"symbol": "M", "hex": "#5B8C3E", "name": "Moss"},
    {"symbol": "T", "hex": "#4B3621", "name": "Dirt"}
  ],
  "map": ["L L L L", "M M M M", "T T T T", "T T T T"],
  "tileset": {
    "columns": 2,
    "tiles": [
      {"name": "ground",    "map": ["L L L L", "M M M M", "T T T T", "T T T T"]},
      {"name": "dirt",      "map": ["T T T T", "T T T T", "T T T T", "T T T T"]},
      {"name": "left edge", "map": [". L L L", ". M M M", ". T T T", ". T T T"]}
    ]
  }
}
```

| Field | What it is |
|---|---|
| `map` | **Required.** List of the tile's rows; one letter per pixel, with or without spaces. `.` is transparent. |
| `palette` | Colors: `symbol` (one letter), `hex` and `name` (optional). |
| `tileW`, `tileH` | Tile size. If missing, taken from `map`. |
| `tileset.columns` | Tiles per row in the tileset PNG. |
| `tileset.tiles` | Tray tiles: `name` (optional), `map` and, if they are a different size, `w` and `h`. Their order is their index in the tileset. |
| `frames`, `fps` | Canvas animation frames (each one a `map`) and their speed. |
| `materials` | Materials: `name` and `symbols` (the material's letters). If missing, the app suggests them from the palette. |
| `palettes`, `scene`, `terrains`, `animations`, `ui` | Written by the app when saving: extra palettes, scene, terrains, animated tiles and settings. No need to write them by hand. |

To ask an AI for a whole tileset, add to your request: *“Give me a Text to Tile JSON with `palette`, `map` and `tileset.tiles`: one tile per piece (ground, left edge, right edge, corners…), each with `name` and a `map` of the same size”*.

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

### Build the setup on your PC (Windows)

If you want the installer without GitHub Actions, `scripts/generar-setup.ps1` does everything on your PC:

1. Checks Node.js, Microsoft's C++ build tools and Rust. If something is missing, it **asks before** installing it with winget (free).
2. Uses the code in the folder if the script is inside the repository; if you downloaded it alone, it fetches the code from GitHub (no Git needed).
3. Builds only the Windows installer and leaves `Text-to-Tile-<version>-setup.exe` (for example `Text-to-Tile-0.3.1-setup.exe`) in the **Text to Tile setup** folder on your Desktop.

Download and run it in PowerShell, without cloning anything:

```powershell
Invoke-WebRequest https://raw.githubusercontent.com/salvamn/text-to-tile/main/scripts/generar-setup.ps1 -OutFile generar-setup.ps1
powershell -ExecutionPolicy Bypass -File .\generar-setup.ps1
```

Or, if you already cloned the repository:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\generar-setup.ps1
```

Options: `-Rama claude/my-branch` builds another branch, `-Destino C:\folder` changes where the setup goes and `-SinPreguntar` installs anything missing without asking. The script's messages are in Spanish. The first build takes 10 to 20 minutes; later ones are much faster.

### Translations

The interface is written in Spanish. `src/i18n.js` holds the English dictionary and translates every visible text when English is selected. To add a new text, add it to `EN` (fixed text) or to `PATTERNS` (text with numbers or names, where `⟨⟩` marks what changes and `$1`, `$2`… the same values in English).

### Structure

```text
text-to-tile/
├─ src/                  Interface (plain HTML, CSS and JavaScript)
│  ├─ index.html
│  ├─ app.js
│  ├─ icons.js           Interface icons (Lucide)
│  ├─ i18n.js            English translation
│  ├─ fonts/             Figtree and JetBrains Mono (OFL 1.1)
│  └─ img/               Icon and Cleridor logo
├─ src-tauri/            Desktop app (Rust + Tauri 2)
│  ├─ src/lib.rs         Commands to save and open files
│  ├─ capabilities/      Window permissions
│  ├─ icons/             Icons generated with "npm run icon"
│  ├─ installer/         Installer images (Cleridor logo)
│  └─ tauri.conf.json    Name, version and installers
├─ assets/app-icon.png   Original icon (1024×1024)
├─ docs/img/             Screenshots and README images
├─ docs/manual/          PDF manual (Spanish and English)
├─ scripts/              generar-setup.ps1: builds the Windows setup on your PC
└─ .github/workflows/    Installers, web version and releases (all manual)
```

### Releasing a version

1. Bump the version in `package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json` and `APP_VERSION` in `src/app.js`.
2. Write the changes in [CHANGELOG.en.md](CHANGELOG.en.md) and [CHANGELOG.md](CHANGELOG.md).
3. Push the changes to `main` and, on GitHub, go to **Actions → “Publicar versión” → “Run workflow”**.
4. GitHub Actions builds the Windows, macOS and Linux installers and creates a **draft release** tagged `v<version>`. Review it and publish it from the Releases tab.

Workflows **only run manually**. To try a Windows installer without publishing anything, use **Actions → “Compilar” → “Run workflow”** and pick the branch; the installer is left as an artifact of that run.

### Web version (GitHub Pages)

`.github/workflows/web.yml` publishes the `src/` folder to GitHub Pages. It is free on a public repository and **only runs by hand**.

1. Once: **Settings → Pages → Source: GitHub Actions**.
2. Every time you want to update the web: **Actions → “Publicar web” → Run workflow**.
3. It lives at https://salvamn.github.io/text-to-tile/.

### Automatic updates

The app uses the Tauri updater: it looks for `latest.json` in the latest release, downloads the new installer, checks its signature and restarts. Turning it on needs a signing key, **only once**:

1. Generate the key on your PC (it asks for a password; keep it):

   ```powershell
   npm run tauri signer generate -- -w "$HOME\.tauri\text-to-tile.key"
   ```

2. Copy the content of `text-to-tile.key.pub` into `src-tauri/tauri.conf.json`, in `plugins.updater.pubkey`.
3. Save the private key and its password as repository secrets (**Settings → Secrets and variables → Actions**), or with GitHub CLI:

   ```powershell
   Get-Content "$HOME\.tauri\text-to-tile.key" -Raw | gh secret set TAURI_SIGNING_PRIVATE_KEY
   gh secret set TAURI_SIGNING_PRIVATE_KEY_PASSWORD
   ```

4. From then on, “Publicar versión” signs the installers and uploads `latest.json`.

**Do not lose the private key:** without it, installed copies can no longer update themselves. Only versions that already include the public key update, so the first version with the key has to be installed by hand. While `pubkey` is empty, the app does not check for updates and “Publicar versión” works as before. The `generar-setup.ps1` script signs nothing.

## Contributing

Improvements are welcome! Read [CONTRIBUTING.en.md](CONTRIBUTING.en.md) before opening a pull request.

## License

Text to Tile is released under the **[Cleridor Source-Available License](LICENSE)** (the Spanish text prevails; an English translation is included in the same file):

| You can | You can't (without written permission) |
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
