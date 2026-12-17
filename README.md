<div align="center">

<img src="docs/img/icono.png" alt="Ícono de Text to Tile" width="112">

# Text to Tile

**Crea tiles y tilesets de pixel art escribiendo letras y eligiendo colores.**<br>
Pensado para quienes hacen juegos y no saben dibujar.

[![Versión](https://img.shields.io/github/v/release/salvamn/text-to-tile?include_prereleases&label=versi%C3%B3n&color=1d6f99)](https://github.com/salvamn/text-to-tile/releases)
![Plataformas](https://img.shields.io/badge/Windows%20%7C%20macOS%20%7C%20Linux-1f222b)
[![Licencia](https://img.shields.io/badge/licencia-c%C3%B3digo%20disponible-2a9d8f)](LICENSE)

<a href="https://cleridor.cl"><img src="docs/img/cleridor-simbolo.png" alt="Logo de Cleridor" height="44"></a><br>
<sub>Hecho por <a href="https://cleridor.cl"><b>Cleridor</b></a> · cleridor.cl</sub>

[English](README.en.md) · **Español**

</div>

<br>

![Text to Tile: lienzo, mapa de texto, vista previa y bandeja de tileset](docs/img/captura-tile.png)

## ¿Qué es?

En Text to Tile un tile se escribe como texto: **cada letra es un color** de tu paleta y el punto `.` es transparente.

```text
Fila  0: . . L . . . . L L . . . . L . .
Fila  1: . L M L . . L M M L . . L M L .
Fila  2: L M M M L L M M S M L L M M M L
```

Pegas el mapa y se pinta solo. Retocas a mano y el texto se actualiza solo. Revisas que el tile se repita sin cortes, lo guardas en la bandeja y exportas el tileset listo para tu motor de juego.

La app está en **español e inglés**: cambia el idioma desde el selector de la esquina superior derecha.

## Características

- **Texto y lienzo en vivo:** lo que escribes se pinta y lo que pintas se escribe.
- **Paletas con letras:** varias paletas para el mismo dibujo (bosque, nieve, cueva…) y paletas conocidas como PICO-8, Sweetie 16 y Endesga 32.
- **Herramientas de dibujo:** lápiz, borrador, relleno, cuentagotas, línea, rectángulo, espejo, desplazar con vuelta y voltear.
- **Vista previa en mosaico** 3×3 y 1×3 para comprobar que los bordes encajan.
- **Bandeja de tileset:** arma la hoja de tiles sin márgenes, en las columnas que quieras.
- **Vista de escena:** coloca los tiles y arma un nivel de prueba.
- **Animación:** varios cuadros por tile, papel cebolla y tiles animados.
- **Variantes al azar** para que un suelo largo no se vea repetido.
- **Buscar y reemplazar letras** en el cuadro, en la animación o en toda la bandeja.
- **Exportación:** PNG a tamaño real o escalado sin desenfoque, tileset PNG y un paquete para **Flame / Tiled** (`.tmx` + `.tsx` + PNG). El proyecto completo se guarda en `.json`.
- **Proyecto de ejemplo** con 6 piezas de suelo de bosque y una guía de primeros pasos.

![Vista de escena con piezas de suelo de bosque](docs/img/captura-escena.png)

## Descargar

Descarga el instalador desde **[Releases](https://github.com/salvamn/text-to-tile/releases)**:

| Sistema | Archivo |
|---|---|
| Windows 10 / 11 | `Text to Tile_x.y.z_x64-setup.exe` (recomendado) o `.msi` |
| macOS | `.dmg` |
| Linux | `.AppImage` o `.deb` |

> [!NOTE]
> Los instaladores todavía no están firmados digitalmente. En Windows puede aparecer el aviso de SmartScreen: pulsa **«Más información» → «Ejecutar de todas formas»**.

Text to Tile funciona sin conexión a internet. Tu trabajo se guarda solo en el equipo; usa **Guardar .json** para tener una copia de tu proyecto.

## Primeros pasos

1. **Elige los colores** en la columna izquierda: cada color tiene una letra.
2. **Escribe o pega el mapa de letras** en «Mapa de texto». Con «En vivo» activado se pinta al dejar de escribir.
3. **Retoca a mano** en el lienzo: clic pinta, clic derecho borra, <kbd>Ctrl</kbd>+<kbd>Z</kbd> deshace.
4. **Revisa la vista previa** 3×3 o 1×3 para ver si el tile encaja sin cortes.
5. **Guarda el tile en la bandeja** y arma un nivel en la pestaña **Escena**.
6. **Exporta** desde la pestaña **Exportar**.

### Usar el tileset en tu juego

| Motor | Qué exportar |
|---|---|
| Godot, LDtk, Tiled | **Tileset PNG**, con celdas del mismo tamaño que tu tile (por ejemplo 16×16). El número de cada tile en la bandeja es su índice. |
| Flutter + Flame | **Paquete Flame/Tiled (.zip)**: el PNG va en `assets/images/`; el `.tmx` y el `.tsx`, en `assets/tiles/`. |

```dart
final mapa = await TiledComponent.load('mi_mapa.tmx', Vector2(16, 16));
world.add(mapa);
```

### Atajos de teclado

| Tecla | Acción |
|---|---|
| <kbd>B</kbd> <kbd>E</kbd> <kbd>G</kbd> <kbd>I</kbd> | Lápiz, borrador, relleno, cuentagotas |
| <kbd>L</kbd> <kbd>R</kbd> | Línea, rectángulo |
| <kbd>M</kbd> <kbd>N</kbd> | Espejo horizontal, espejo vertical |
| <kbd>1</kbd>–<kbd>9</kbd> / <kbd>0</kbd> | Elegir color / transparente |
| <kbd>[</kbd> <kbd>]</kbd> | Paleta anterior / siguiente |
| <kbd>,</kbd> <kbd>.</kbd> | Cuadro de animación anterior / siguiente |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Deshacer / rehacer |

## Desarrollo

Text to Tile es una app de escritorio hecha con **[Tauri 2](https://tauri.app)**. Toda la interfaz es HTML, CSS y JavaScript sin compilar (`src/`). La parte en Rust (`src-tauri/`) solo agrega la ventana nativa y los diálogos de guardar y abrir.

### Requisitos

- [Node.js](https://nodejs.org) 20 o superior
- [Rust](https://rustup.rs) (canal estable)
- En Windows: [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) y WebView2, que ya viene en Windows 10 y 11
- Más detalles por sistema en la [guía de requisitos de Tauri](https://v2.tauri.app/start/prerequisites/)

### Comandos (PowerShell)

```powershell
git clone https://github.com/salvamn/text-to-tile.git
cd text-to-tile
npm install

# Abrir la app en modo desarrollo (recarga al guardar cambios)
npm run dev

# Generar los instaladores en src-tauri\target\release\bundle\
npm run build
```

También puedes abrir `src/index.html` directamente en un navegador para probar la interfaz sin compilar nada. En ese modo, los archivos se descargan en tu carpeta de Descargas.

### Traducciones

La interfaz está escrita en español. `src/i18n.js` tiene el diccionario en inglés y traduce cada texto visible cuando se elige ese idioma. Para agregar un texto nuevo, súmalo a `EN` (texto fijo) o a `PATTERNS` (texto con números o nombres, donde `⟨⟩` marca lo que cambia y `$1`, `$2`… lo mismo en inglés).

### Estructura

```text
text-to-tile/
├─ src/                  Interfaz (HTML, CSS y JavaScript sin compilar)
│  ├─ index.html
│  ├─ app.js
│  ├─ i18n.js            Traducción al inglés
│  ├─ fonts/             Figtree y JetBrains Mono (OFL 1.1)
│  └─ img/               Ícono y logo de Cleridor
├─ src-tauri/            App de escritorio (Rust + Tauri 2)
│  ├─ src/lib.rs         Comandos para guardar y abrir archivos
│  ├─ capabilities/      Permisos de la ventana
│  ├─ icons/             Íconos generados con «npm run icon»
│  └─ tauri.conf.json    Nombre, versión e instaladores
├─ assets/app-icon.png   Ícono original (1024×1024)
├─ docs/img/             Capturas e imágenes del README
└─ .github/workflows/    Compilación de instaladores en GitHub Actions
```

### Publicar una versión

1. Sube la versión en `package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json` y `APP_VERSION` en `src/app.js`.
2. Anota los cambios en [CHANGELOG.md](CHANGELOG.md) y [CHANGELOG.en.md](CHANGELOG.en.md).
3. Crea la etiqueta y súbela:

   ```powershell
   git tag v0.1.0
   git push origin v0.1.0
   ```

4. GitHub Actions compila los instaladores de Windows, macOS y Linux y crea un **borrador de release**. Revísalo y publícalo desde la pestaña Releases.

Cada push a una rama compila además el instalador de Windows y lo deja como artefacto en la pestaña **Actions**.

## Contribuir

¡Las mejoras son bienvenidas! Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un pull request.

## Licencia

Text to Tile se publica bajo la **[Licencia de Código Disponible de Cleridor](LICENSE)**:

| ✅ Puedes | ❌ No puedes (sin permiso escrito) |
|---|---|
| Descargar y usar la app gratis, también para juegos comerciales | Redistribuir, vender o publicar la app o versiones modificadas |
| Usar como quieras los tiles y tilesets que crees: son tuyos | Presentarla como propia o quitar los avisos de autoría |
| Ver el código, hacer un fork y proponer mejoras con pull requests | Usar los nombres «Text to Tile» o «Cleridor» ni sus logos |

Los componentes de terceros (Tauri, fuentes, paletas) se rigen por sus propias licencias: ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

<div align="center">
<a href="https://cleridor.cl"><img src="docs/img/cleridor-simbolo.png" alt="Cleridor" height="36"></a><br>
<sub>© 2026 <a href="https://cleridor.cl">Cleridor</a> · contacto@cleridor.cl</sub>
</div>
