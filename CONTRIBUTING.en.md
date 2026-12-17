# Contributing to Text to Tile

**English** · [Español](CONTRIBUTING.md)

Thanks for wanting to improve Text to Tile! This guide explains how to propose changes.

## Before you start

- Text to Tile uses the [Cleridor Source-Available License](LICENSE). You can fork and modify the code to propose improvements, but not publish or distribute your own version.
- **By submitting a pull request you accept section 3 of the license:** you grant Cleridor permission to use and distribute your contribution as part of Text to Tile. You keep the copyright of your work.
- For big changes, open an *issue* first to discuss the idea.

## How to propose a change

1. Fork the repository and create a branch with a descriptive name, for example `feature/auto-shading`.
2. Make your changes and try them with `npm run dev`. For interface-only changes, opening `src/index.html` in a browser also works.
3. Check that the app opens with no console errors and that existing features still work: painting, text map, tray, scene and export. Try it in both languages.
4. Open a pull request explaining **what** changes and **why**. If it is visual, add a screenshot.

GitHub Actions workflows only run manually; the maintainer will build the installer when reviewing your pull request.

## Code style

- **Interface (`src/`):** plain HTML, CSS and JavaScript, with no frameworks or build step. Keep it that way: it opens directly in the browser and doesn't need `npm run build` to be tested.
- **Interface texts are written in Spanish,** in plain language: the tool is meant for people who don't know design. Add the English version of every new text to `src/i18n.js`.
- **Rust (`src-tauri/`):** format with `cargo fmt` and check with `cargo clippy`.
- Don't add new dependencies without discussing it first.
- If you add a third-party resource (font, palette, icon), make sure its license allows it and list it in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [THIRD_PARTY_NOTICES.en.md](THIRD_PARTY_NOTICES.en.md).

## Reporting bugs

Open an *issue* with:

- your operating system and the Text to Tile version (**About** menu);
- the steps to reproduce the bug;
- what you expected to happen and what happened;
- if possible, the `.json` project that causes the problem.

## Contact

contacto@cleridor.cl · [cleridor.cl](https://cleridor.cl)
