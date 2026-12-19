# Changelog

**English** · [Español](CHANGELOG.md)

Every Text to Tile version. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **Variant groups:** tiles with the same group name are versions of the same piece (blue tag on the thumbnail). Variants added from “Variants” join the original tile’s group. The group is saved in the `.json` (`group` field).
- **Mix variants** in the scene: when painting, and in terrain pieces, each cell picks a version of the group at random (always the same one for that cell). **Another mix** shuffles again.
- **Check seams** (in the tray): tests each tile against itself in a strip and stacked, and each variant against the others in its group. **Mark seams** draws in red, in the scene, the edges between neighbors that do not fit.
- **Y rule** inside “Check seams”: measures the height where the top material (the grass) ends and the one below begins, and where the silhouette starts, on each side of every join. It warns when they don’t match in a repeating tile, between variants of a group and between the top pieces of a terrain set (corner, edge, center). In the scene, those joins are marked in orange.

### Changed

- **Ask an AI** builds a stricter request: numbered mandatory rules (exact size, one character per pixel, only the palette symbols, exact number of tiles, only the code block), a 3 × 3 example with the exact format and a checklist so the AI reviews its answer before sending it. In English, rows use “Row”.

## [0.3.1] — 2026-12-19

### Added

- **Layers inside the tile:** split shape, light and details; you paint on the active layer without touching the others, and you can hide, reorder, duplicate and merge them. What is exported and goes to the tray is the mix of all of them. They are saved in the project.
- **Reference image**, semi-transparent, under (or over) the canvas, with opacity. It is not exported.
- **“In game” view:** the tile repeated at real size (1× to 4×) over a background color.
- **Shape brushes** (K key): leaf, blade, clump, stone, flower and crack with the active material’s tones, normal or flipped, and **Selection as brush** to save your own.
- **Dither** (D key): paints in a checkerboard pattern to blend two colors.
- **Selective outline:** each edge takes the darkest tone of the material it touches.
- **Color counter** for the tile and a **pillow shading** warning (also in “Check”).
- **Cut into tiles:** cuts a big drawing (tree, house) into 8, 16 or 32 tiles for the tray and makes a stamp for the scene.
- **Frame sheet:** exports the animation frames in a row, with a `.json` of each frame’s size.
- **Object recipes** with a transparent background: rock, bush, chest and crate.
- **Ask an AI:** objects or decorations, and characters with animation frames.
- In the “New project” window, if Documents is blocked, a notice and a **try Documents again** button.

### Fixed

- The app remembers that Documents was blocked and no longer tries to write there on every start, so Windows Defender does not warn again.
- **Saving projects on Windows:** if Documents › Text to Tile cannot be written (for example, with Windows Defender “Controlled folder access” or with Documents in OneDrive), projects are saved in the app data folder and all of them are still listed together. The error notice no longer repeats all the time.
- Work that could not be saved is recovered the next time the app opens, as a project (“My project” if none had ever been saved).

## [0.3.0] — 2026-12-19

### Added

- **Projects:** a start screen with your projects (thumbnail, tile size, number of tiles and last edit), sorted by the one you edited last. **New project** asks for a name, tile size and palette (Dark Forest, PICO-8, the one in a `.json` file, or empty). Each project saves itself; in the installed app, in Documents › Text to Tile. The **⋯** menu opens, renames, duplicates, exports or deletes. The project name and whether it is saved show at the top, and **Projects** goes back to the list.
- **Just try:** a free workspace that is not saved in your projects, with **Save as project**. **Sample** now opens here, without touching your projects.
- **Light and materials:** a **Color | Light** view (V key) that shows the tile in grays by each color’s real lightness. **Materials** that group colors from light to shadow, suggested from the palette and editable (name, **+** adds the active color, Alt+click removes it). In the Light view, **light levels** 1–5 to paint with. **Lighten** (U) and **Darken** (J) tools that move a pixel one step within its material, and **Swap material** in the tile or the tray too. Materials are saved in the project (`materials` in the JSON).
- **Ellipse** (O key), filled or outline, and **Wrap around edges** (W key): what is drawn past one edge appears on the opposite one; the canvas frame turns yellow.
- PDF manual: new **“Your projects”** and **“Light and materials”** chapters, new tools and shortcuts, and updated screenshots.
- After updating, what you had on the workspace becomes the project “My project”. **Open** on a `.json` adds it as a new project.
- A roomier tray: **S, M or L** thumbnails that use the available space, **Expand** to see it in a big window (with arrows, Enter and Del), and a small picture of the exported sheet next to “Sheet columns”.
- Tray: **Lock** to mark the tiles you need and **Delete unlocked** to remove the rest at once. A locked tile is not deleted by mistake.
- Terrain: you choose which pieces to add (click to leave them out). If a set is missing a piece, the brush uses the closest one.
- Scene: **Numbers** checkbox that shows the tray number of each tile in its cell (yellow: front layer).
- **Splash screen** in the desktop app: a tile is typed with letters and turns into pixels while the app loads, without the white flash at startup.
- **Beginner PDF manual** (Spanish and English) in `docs/manual/`: step-by-step tutorial, screenshots, boxes explaining every technical word and a glossary. It comes inside the installer and opens with the **Manual (PDF)** button.
- Thin, rounded scrollbars in the app colors.
- Professional line icons ([Lucide](https://lucide.dev)) across the whole interface instead of emojis and symbols. In narrow windows, the less used header buttons show only their icon.
- **Automatic updates** (turned on once the signing key is set up): new-version notice and **About → Check for updates**.
- Manual **“Publicar web”** workflow for the web version on GitHub Pages.
- **Select** tool to copy, cut, paste and delete areas (also between tiles).
- Linked text and canvas: the letter under the mouse is highlighted in the text and the text cursor marks its pixel.
- Tablet: two-finger zoom and pan, and bigger buttons on touch screens.
- **Godot 4 / LDtk package**: tileset PNG + `TileSet` `.tres` for `TileMapLayer` + LDtk steps.
- **Import PNG image** as one tile or cut into tiles for the tray, with exact colors or matched to your palette (also by dragging the image).
- Scene: **front layer** for decoration (second layer in the `.tmx`), **stamps** to save and repeat areas, and **Generate level** for platform levels with your terrain set or the tray tiles.
- **Generate and check** panel: seamless tile recipes (grass-topped ground, grass, dirt, stone, brick, water, sand, wood, snow, lava), 6 color biomes, **Biome pack** for the tray, **Shade**, **Outline** and **Check** with stray-pixel cleanup.
- **Ask an AI**: builds the request for ChatGPT, Claude or Gemini with your size and palette (one tile, 9-piece terrain set, variants or animation), as JSON or text maps.
- Pasting text with several tiles: each `// name` is a new tile in the tray, and `L = #hex (name)` lines add the palette.
- Right click no longer opens the browser menu (Reload, Inspect…), except in text boxes, where it is useful to copy and paste.
- **Open** and **Paste JSON** buttons in the top bar. Paste JSON loads a project (or a text map) instantly, accepts an AI's ```json block and rows with spaces, and works out the tile size.
- Pasting now **adds the tiles to the tray** without erasing the previous ones, with their colors (if a letter clashes with another color, it gets a free letter). “Replace project” opens what you pasted as a new project.
- <kbd>Ctrl</kbd>+<kbd>V</kbd> outside text boxes adds the copied JSON tiles to the tray; <kbd>Ctrl</kbd>+<kbd>O</kbd> opens a project.
- The setup and the uninstaller use the Text to Tile icon, and the installer shows the Cleridor logo in the header and on the welcome and finish screens (in the MSI too).

### Fixed

- After **Undo**, a new tile could get the same internal number as another one, and the scene showed a different tile than the chosen one. The numbers now repair themselves, also in projects already saved.

## [0.2.0] — 2026-12-17

### Added

- **Terrain** tab: creates a 16-piece set (3×3 block, pillar, platform and single block) from a grass-topped ground tile, with a level preview before adding it.
- **Terrain brush** in the Scene view: each cell picks its own piece based on its neighbors.

### Changed

- GitHub Actions workflows (“Compilar” and “Publicar versión”) only run manually.

### Fixed

- The window adapts to small sizes: side columns shrink, canvas and text sit side by side only when there is room, and automatic zoom fits the canvas when the size changes (turned off when you change the zoom by hand; “Fit” turns it back on).
- Dragging fast in the Scene view skipped cells.

## [0.1.0] — 2026-12-17

First desktop release.

### Added

- Desktop app for Windows, macOS and Linux built with Tauri 2, with native save and open dialogs.
- Interface in Spanish (original) and English, with a language selector.
- Text map and canvas synced live; tolerant reader that accepts “Fila N:” / “Row N:” prefixes, `//` comments and quoted rows.
- Palettes with letters, several palettes per project (Dark Forest, Snow, Crystal Cave) and known palettes (PICO-8, Sweetie 16, Endesga 32).
- Tools: pencil, eraser, fill, eyedropper, line, rectangle, mirror, wrap-around shift, “½ Center” and flip.
- Tiled preview in 3×3 and 1×3.
- Tileset tray, scene view, animation frames with onion skin, random variants and find and replace for letters.
- Export to PNG (actual size and scaled), tileset PNG with no margins, Flame/Tiled package (`.tmx`, `.tsx`, PNG) and `.json` project.
- Sample project with 6 forest ground pieces and a getting started guide.
- Cleridor branding, “About” dialog and bundled fonts so it works offline.

[0.3.1]: https://github.com/salvamn/text-to-tile/releases/tag/v0.3.1
[0.3.0]: https://github.com/salvamn/text-to-tile/releases/tag/v0.3.0
[0.2.0]: https://github.com/salvamn/text-to-tile/releases/tag/v0.2.0
[0.1.0]: https://github.com/salvamn/text-to-tile/releases/tag/v0.1.0
