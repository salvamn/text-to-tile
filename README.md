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

### [Descargar para Windows (setup.exe)](https://github.com/salvamn/text-to-tile/releases/latest/download/Text-to-Tile-setup.exe)

<sub>Otras plataformas y versiones: <a href="https://github.com/salvamn/text-to-tile/releases">Releases</a></sub>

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

- **Proyectos con nombre:** al abrir la app ves tus proyectos con su miniatura, ordenados por el último que editaste. Cada uno se guarda solo mientras trabajas (en la app instalada, en **Documentos › Text to Tile**, una carpeta por proyecto; si Windows no deja escribir ahí, en la carpeta de datos de la app). Desde el botón **⋯** los abres, renombras, duplicas, exportas o borras.
- **Luz y materiales:** el interruptor **Color | Luz** muestra el tile en grises según lo claro de cada color, para revisar la forma y el contraste. Los **materiales** agrupan los colores de una misma cosa (pasto, tierra, piedra) de su luz a su sombra; la app los propone sola desde la paleta. En la vista Luz pintas por **nivel de luz** (teclas 1–5), **Aclarar** y **Oscurecer** suben o bajan un paso dentro del material, y **Cambiar material** recolorea manteniendo la luz.
- **Más herramientas:** **Elipse** (círculos y óvalos, llenos o solo borde) y **Continuo en los bordes**: lo que dibujas más allá de un borde aparece en el opuesto, para que el tile empalme solo.
- **Capas, referencia y vista en el juego:** separa forma, luz y detalles en capas; pon una imagen de referencia semitransparente bajo el lienzo; mira el tile repetido a tamaño real sobre un fondo.
- **Variantes y costuras:** agrupa versiones de una pieza y la escena y el terreno las mezclan solos; **Revisar costuras** prueba cada tile y sus variantes en tira y apilados, comprueba que la línea del pasto quede a la misma altura en cada unión (regla de Y), y **Marcar costuras** las muestra en la escena.
- **Pinceles y acabado:** pinceles de forma (hoja, mata, piedra… y los tuyos desde una selección), tramado, contorno selectivo, contador de colores y aviso de sombreado de almohada.
- **Objetos y personajes:** recetas de roca, arbusto, cofre y caja; **Cortar en tiles** para dibujos grandes (con sello para la escena); **Hoja de cuadros** para personajes animados; pedidos a una IA de objetos y personajes.
- **Solo probar:** una mesa libre que no aparece en tus proyectos; si te gusta lo que hiciste, **Guardar como proyecto**.
- **Texto y lienzo en vivo:** lo que escribes se pinta y lo que pintas se escribe.
- **Paletas con letras:** varias paletas para el mismo dibujo (bosque, nieve, cueva…) y paletas conocidas como PICO-8, Sweetie 16 y Endesga 32.
- **Herramientas de dibujo:** lápiz, borrador, relleno, cuentagotas, línea, rectángulo, espejo, desplazar con vuelta y voltear.
- **Seleccionar, copiar y pegar** zonas del lienzo (también entre tiles), con <kbd>S</kbd>, <kbd>Ctrl</kbd>+<kbd>C</kbd>/<kbd>X</kbd>/<kbd>V</kbd> y <kbd>Supr</kbd>.
- **Texto y lienzo enlazados:** al pasar el ratón por un píxel se resalta su letra en el texto, y al mover el cursor en el texto se marca su píxel.
- **Tablet:** pinta con el dedo o el lápiz; con dos dedos haces zoom y te mueves por el lienzo. Los botones se agrandan en pantallas táctiles.
- **Vista previa en mosaico** 3×3 y 1×3 para comprobar que los bordes encajan.
- **Bandeja de tileset:** arma la hoja de tiles sin márgenes, en las columnas que quieras. Con **Candado** marcas los que te sirven y **Borrar sin candado** quita el resto. Tamaño de miniaturas S, M o L, y **Ampliar** para verla en una ventana grande.
- **Set de terreno:** a partir de un solo tile de suelo con pasto se crean las 16 piezas para armar niveles (bloque 3×3, pilar, plataforma y bloque suelto). Eliges qué piezas añadir con un clic; si falta alguna, el pincel usa la más parecida.
- **Vista de escena con pincel de terreno:** pintas el nivel como si fueran cuadritos y cada celda elige su pieza sola: pasto donde hay aire, bordes, esquinas e interior. También puedes colocar tiles sueltos de la bandeja.
- **Escena con capas, sellos y niveles:** una capa de frente para decorar encima del fondo (se exporta como segunda capa en el `.tmx`), **Crear sello** para guardar una zona y repetirla, y **Generar nivel** para armar un nivel de plataformas al azar con tu set de terreno.
- **Animación:** varios cuadros por tile, papel cebolla y tiles animados.
- **Variantes al azar** para que un suelo largo no se vea repetido.
- **Recetas:** crea con un clic tiles de suelo con pasto, pasto, tierra, piedra, ladrillo, agua, arena, madera, nieve o lava, que se repiten sin cortes, con los colores de 6 biomas (bosque, nieve, desierto, cueva de cristal, volcán y pantano).
- **Pack de bioma:** llena la bandeja con un set completo del bioma (suelo, tierra, piedra, ladrillo, agua o lava, arena o madera y pasto).
- **Sombrear y Contorno:** agregan luz arriba a la izquierda, sombra abajo a la derecha y un borde oscuro, con tonos de tu paleta o creados para combinar.
- **Revisar:** avisa si los bordes no encajan, si hay píxeles sueltos, colores casi iguales, poco contraste o letras sin color, y limpia los píxeles sueltos con un clic.
- **Buscar y reemplazar letras** en el cuadro, en la animación o en toda la bandeja.
- **Exportación:** PNG a tamaño real o escalado sin desenfoque, tileset PNG un paquete para **Flame / Tiled** (`.tmx` + `.tsx` + PNG) y un paquete para **Godot 4 / LDtk** (`TileSet` `.tres` + PNG). El proyecto completo se guarda en `.json`.
- **Importar imagen PNG:** convierte un dibujo en letras, como un tile o cortado en tiles para la bandeja (salta los vacíos y repetidos), con sus colores exactos o ajustado a tu paleta. También puedes arrastrar la imagen a la ventana.
- **Proyecto de ejemplo** con 6 piezas de suelo de bosque y una guía de primeros pasos.

![Vista de escena con piezas de suelo de bosque](docs/img/captura-escena.png)

## Descargar

**Windows:** descarga directa del instalador de la última versión → **[Text-to-Tile-setup.exe](https://github.com/salvamn/text-to-tile/releases/latest/download/Text-to-Tile-setup.exe)**

**Sin instalar nada:** usa la versión web en **[salvamn.github.io/text-to-tile](https://salvamn.github.io/text-to-tile/)**. Tu trabajo se guarda en ese navegador y los archivos se descargan en tu carpeta de Descargas.

La app instalada busca versiones nuevas una vez al día y te avisa; también puedes buscarlas en **Acerca de → Buscar actualizaciones**.

Para otras plataformas o versiones anteriores, entra a **[Releases](https://github.com/salvamn/text-to-tile/releases)**:

| Sistema | Archivo |
|---|---|
| Windows 10 / 11 | `Text to Tile_x.y.z_x64-setup.exe` (recomendado) o `.msi` |
| macOS | `.dmg` |
| Linux | `.AppImage` o `.deb` |

> [!NOTE]
> Los instaladores todavía no están firmados digitalmente. En Windows puede aparecer el aviso de SmartScreen: pulsa **«Más información» → «Ejecutar de todas formas»**.

Text to Tile funciona sin conexión a internet. Tus proyectos se guardan solos: en la app instalada, en **Documentos › Text to Tile** (una carpeta por proyecto, con `proyecto.json` e `info.json`); si Windows no deja escribir ahí (por ejemplo, por la protección de carpetas de Windows Defender o por OneDrive), en la carpeta de datos de la app, `%APPDATA%\cl.cleridor.texttotile\Proyectos`. La ventana **Nuevo proyecto** muestra cuál se está usando. En la web, en ese navegador. Para tener una copia aparte, usa **⋯ → Exportar .json** en la pantalla de inicio o **Guardar .json** en el editor.

## Primeros pasos

> **¿Partes de cero?** Lee el **[Manual de Text to Tile (PDF)](docs/manual/Manual-Text-to-Tile.pdf)**: explica todo con palabras simples, trae un tutorial paso a paso, capturas y un glosario con cada palabra técnica. También viene dentro del instalador: ábrelo con el botón **Manual (PDF)** en la Guía, en Atajos o en Acerca de.

1. **Crea un proyecto** en la pantalla de inicio: ponle nombre, elige el tamaño del tile y la paleta para empezar. Si solo quieres experimentar, entra a **Solo probar**. Con **Proyectos**, arriba a la izquierda, vuelves a la lista.
1. **Elige los colores** en la columna izquierda: cada color tiene una letra.
2. **Escribe o pega el mapa de letras** en «Mapa de texto». Con «En vivo» activado se pinta al dejar de escribir. Si tienes un proyecto completo en JSON, usa **Abrir** o **Pegar JSON** en la barra de arriba.
3. **Retoca a mano** en el lienzo: clic pinta, clic derecho borra, <kbd>Ctrl</kbd>+<kbd>Z</kbd> deshace.
4. **Revisa la vista previa** 3×3 o 1×3 para ver si el tile encaja sin cortes.
5. **Guarda el tile en la bandeja**, o crea un **set de terreno** en la pestaña **Terreno** y pinta un nivel en la pestaña **Escena**.
6. **Exporta** desde la pestaña **Exportar**.

### Usar el tileset en tu juego

| Motor | Qué exportar |
|---|---|
| Godot 4 | **Paquete Godot 4 / LDtk (.zip)**: copia la carpeta `tiles` a tu proyecto y carga el `.tres` en un nodo `TileMapLayer`. |
| LDtk | **Paquete Godot 4 / LDtk (.zip)** o **Tileset PNG**: el LEEME trae los pasos para agregarlo como tileset. |
| Tiled y otros | **Tileset PNG**, con celdas del mismo tamaño que tu tile (por ejemplo 16×16). El número de cada tile en la bandeja es su índice. |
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
| <kbd>S</kbd> | Seleccionar; luego <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd>, <kbd>Ctrl</kbd>+<kbd>A</kbd> y <kbd>Supr</kbd> |
| <kbd>M</kbd> <kbd>N</kbd> | Espejo horizontal, espejo vertical |
| <kbd>1</kbd>–<kbd>9</kbd> / <kbd>0</kbd> | Elegir color / transparente |
| <kbd>[</kbd> <kbd>]</kbd> | Paleta anterior / siguiente |
| <kbd>,</kbd> <kbd>.</kbd> | Cuadro de animación anterior / siguiente |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Deshacer / rehacer |
| <kbd>Ctrl</kbd>+<kbd>O</kbd> | Abrir un proyecto .json |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | Pegar un proyecto JSON o un mapa de texto |
| <kbd>Ctrl</kbd>+<kbd>V</kbd> (fuera de los cuadros de texto) | Sumar a la bandeja los tiles del JSON copiado |

## Pedirle un tile a una IA

Si no sabes qué letras poner, puedes pedirle el mapa a un asistente de IA (Claude, ChatGPT, Gemini…).

**La forma fácil: Pedir a una IA** (barra de arriba). Escribes lo que quieres («suelo de pasto con flores»), eliges si pides un tile, un **set de terreno** de 9 piezas, variantes o una animación, y la app arma el pedido con tu tamaño y tu paleta. Lo copias a la IA y pegas su respuesta con **Ya tengo la respuesta**. Los tiles van directo a la bandeja.

Text to Tile entiende la respuesta tal como la entrega la IA, aunque traiga texto alrededor:

- **JSON** con `palette` y `tileset.tiles` (ver [Formato del proyecto JSON](#formato-del-proyecto-json)).
- **Mapas de texto**: la paleta en líneas `L = #A3C95B (luz musgo)`, y cada tile después de una línea `// nombre`, con sus filas `Fila 0: L L M …`. Cada `// nombre` pasa a ser un tile en la bandeja.

**A mano:** copia esta plantilla, cambia lo que está entre corchetes y pega la respuesta en **Mapa de texto**.

```text
Necesito un tile de pixel art de [16×16] para un juego de plataformas 2D,
escrito como mapa de texto para la herramienta Text to Tile.

Qué quiero: [describe el tile, por ejemplo «suelo de cueva con musgo azul
arriba y pequeños cristales entre las rocas»].

Paleta (usa SOLO estas letras):
L = #8FF0E4 (cristal luz)
M = #3FB5B0 (cristal base)
S = #1F5D66 (cristal sombra)
P = #5D5670 (roca)
T = #2F2840 (tierra)
O = #15111F (oscuro)
. = transparente

Reglas:
- Exactamente [16] filas y [16] símbolos por fila, separados por un espacio.
- Cada fila empieza con «Fila N:», contando desde 0.
- La luz viene de arriba a la izquierda: tonos claros arriba, oscuros abajo.
- Usa como máximo 3 tonos por material (claro, medio y oscuro).
- Debe repetirse sin cortes hacia los lados: la columna 15 tiene que
  continuar en la columna 0.
- Entrega el mapa dentro de un bloque de código, sin explicaciones.
```

**¿No tienes paleta?** Es opcional dársela: también puedes pedirle que la proponga. Reemplaza el bloque «Paleta» de la plantilla por este:

```text
Paleta: propón tú una de [6] colores que combinen con el tema. Para cada
color dame una sola letra mayúscula, su código hex y un nombre, así:
L = #A3C95B (luz musgo)
Usa «.» para lo transparente. Entrega la paleta antes del mapa.
```

Para cargar esa paleta en Text to Tile, pega primero el mapa: cada letra nueva aparece en rojo bajo el lienzo con un botón **+ Añadir**. Después, en la columna izquierda, escribe en cada letra el código hex y el nombre que te dio la IA. También puedes crearlas una por una con **+ Añadir color**.

La respuesta se verá así, lista para pegar:

```text
Fila  0: . . L . . . . L L . . . . L . .
Fila  1: . L M L . . L M M L . . L M L .
Fila  2: L M M M L L M M S M L L M M M L
…
```

**¿Lo quieres aún más rápido?** Pídele el tile como proyecto JSON y pégalo con **Pegar JSON** (arriba en la app) o con <kbd>Ctrl</kbd>+<kbd>V</kbd> sobre la app: sus tiles se **suman a la bandeja** con sus colores, sin borrar lo que ya tienes, así que puedes ir pegando pieza por pieza hasta armar el tileset. Si una letra ya existe con otro color, Text to Tile le da una letra libre para que nada cambie de color. Los tiles pegados tienen que ser del mismo tamaño que los de la bandeja. Para abrirlo como proyecto nuevo, usa **Reemplazar proyecto** en la ventana de pegar. Agrega esto al final de tu pedido:

```text
Entrega el resultado como JSON de Text to Tile, en un bloque de código, así:
{
  "palette": [ {"symbol": "L", "hex": "#A3C95B", "name": "Luz musgo"} ],
  "map": [ "L L M . . .", "..." ]
}
"map" lleva una fila por línea del tile, con las letras separadas por espacio.
```

Text to Tile acepta el bloque ```` ```json ```` tal cual lo copias de la IA, filas con o sin espacios, y deduce el tamaño del tile a partir del mapa. Si el JSON trae un error, la ventana de pegar te dice cuál. Todos los campos, incluido cómo armar un tileset completo, están en [Formato del proyecto JSON](#formato-del-proyecto-json).

**Consejos**

- **Usa las letras de tu paleta.** Copia en la plantilla las letras y colores que ya tienes en Text to Tile. Si la IA inventa una letra, la herramienta la marca en rojo y te ofrece añadirla con un clic.
- **Revisa la vista previa** 1×3 o 3×3. Si ves un corte, pídele: *«corrige los bordes: la columna 15 debe empalmar con la columna 0»*, o arréglalo tú con «½ Centro».
- **Pide piezas que encajen:** *«ahora haz la pieza izquierda y la derecha del mismo suelo, con el borde exterior cerrado con O»* o *«una pared que se repita hacia abajo: la fila 15 debe continuar en la fila 0»*.
- **Dale un ejemplo:** pega el mapa de un tile que te guste (botón «Copiar texto») y pide *«otro tile con el mismo estilo, pero con…»*.
- **Pide animaciones:** *«3 versiones del mismo tile donde el pasto se mueve 1 píxel»*. Luego pega cada una en un cuadro nuevo (**+ Cuadro**).

### Formato del proyecto JSON

Es el mismo formato de **Guardar .json** y **Copiar proyecto como JSON**. Para pegarlo o abrirlo basta con `map`; todo lo demás es opcional.

**Un tile:**

```json
{
  "palette": [
    {"symbol": "L", "hex": "#A3C95B", "name": "Luz musgo"},
    {"symbol": "M", "hex": "#5B8C3E", "name": "Musgo"},
    {"symbol": "T", "hex": "#4B3621", "name": "Tierra"}
  ],
  "map": ["L L L L", "M M M M", "T T T T", "T T T T"]
}
```

**Un tileset completo:** agrega `tileset` con los tiles que irán a la bandeja, en orden. `map` es el tile que queda abierto en el lienzo.

```json
{
  "palette": [
    {"symbol": "L", "hex": "#A3C95B", "name": "Luz musgo"},
    {"symbol": "M", "hex": "#5B8C3E", "name": "Musgo"},
    {"symbol": "T", "hex": "#4B3621", "name": "Tierra"}
  ],
  "map": ["L L L L", "M M M M", "T T T T", "T T T T"],
  "tileset": {
    "columns": 2,
    "tiles": [
      {"name": "suelo",           "map": ["L L L L", "M M M M", "T T T T", "T T T T"]},
      {"name": "tierra",          "map": ["T T T T", "T T T T", "T T T T", "T T T T"]},
      {"name": "borde izquierdo", "map": [". L L L", ". M M M", ". T T T", ". T T T"]}
    ]
  }
}
```

| Campo | Qué es |
|---|---|
| `map` | **Obligatorio.** Lista de filas del tile; una letra por píxel, con o sin espacios. `.` es transparente. |
| `palette` | Colores: `symbol` (una letra), `hex` y `name` (opcional). |
| `tileW`, `tileH` | Tamaño del tile. Si faltan, se sacan de `map`. |
| `tileset.columns` | Tiles por fila en el tileset PNG. |
| `tileset.tiles` | Tiles de la bandeja: `name` (opcional), `map` y, si son de otro tamaño, `w` y `h`. Su orden es su índice en el tileset. |
| `frames`, `fps` | Cuadros de animación del lienzo (cada uno es un `map`) y su velocidad. |
| `materials` | Materiales: `name` y `symbols` (las letras del material). Si faltan, la app los propone desde la paleta. |
| `palettes`, `scene`, `terrains`, `animations`, `ui` | Los escribe la app al guardar: paletas extra, escena, terrenos, tiles animados y ajustes. No hace falta escribirlos a mano. |

Para pedirle a una IA un tileset entero, agrega a tu pedido: *«Entrega un JSON de Text to Tile con `palette`, `map` y `tileset.tiles`: un tile por pieza (suelo, borde izquierdo, borde derecho, esquinas…), cada uno con `name` y `map` del mismo tamaño»*.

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

### Generar el setup en tu PC (Windows)

Si quieres el instalador sin usar GitHub Actions, `scripts/generar-setup.ps1` lo hace todo en tu PC:

1. Revisa Node.js, las herramientas de C++ de Microsoft y Rust. Si falta algo, **te pregunta antes** de instalarlo con winget (gratis).
2. Usa el código de la carpeta si el script está dentro del repositorio; si lo descargaste suelto, baja el código de GitHub (no necesita Git).
3. Compila solo el instalador de Windows y deja `Text-to-Tile-<versión>-setup.exe` (por ejemplo `Text-to-Tile-0.3.1-setup.exe`) en la carpeta **Text to Tile setup** del Escritorio.

Descárgalo y ejecútalo en PowerShell, sin clonar nada:

```powershell
Invoke-WebRequest https://raw.githubusercontent.com/salvamn/text-to-tile/main/scripts/generar-setup.ps1 -OutFile generar-setup.ps1
powershell -ExecutionPolicy Bypass -File .\generar-setup.ps1
```

O, si ya clonaste el repositorio:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\generar-setup.ps1
```

Opciones: `-Rama claude/mi-rama` compila otra rama, `-Destino C:\carpeta` cambia dónde queda el setup y `-SinPreguntar` instala lo que falte sin preguntar. La primera compilación tarda 10 a 20 minutos; las siguientes son mucho más rápidas.

### Traducciones

La interfaz está escrita en español. `src/i18n.js` tiene el diccionario en inglés y traduce cada texto visible cuando se elige ese idioma. Para agregar un texto nuevo, súmalo a `EN` (texto fijo) o a `PATTERNS` (texto con números o nombres, donde `⟨⟩` marca lo que cambia y `$1`, `$2`… lo mismo en inglés).

### Estructura

```text
text-to-tile/
├─ src/                  Interfaz (HTML, CSS y JavaScript sin compilar)
│  ├─ index.html
│  ├─ app.js
│  ├─ icons.js           Íconos de la interfaz (Lucide)
│  ├─ i18n.js            Traducción al inglés
│  ├─ fonts/             Figtree y JetBrains Mono (OFL 1.1)
│  └─ img/               Ícono y logo de Cleridor
├─ src-tauri/            App de escritorio (Rust + Tauri 2)
│  ├─ src/lib.rs         Comandos para guardar y abrir archivos
│  ├─ capabilities/      Permisos de la ventana
│  ├─ icons/             Íconos generados con «npm run icon»
│  ├─ installer/         Imágenes del instalador (logo de Cleridor)
│  └─ tauri.conf.json    Nombre, versión e instaladores
├─ assets/app-icon.png   Ícono original (1024×1024)
├─ docs/img/             Capturas e imágenes del README
├─ docs/manual/          Manual en PDF (español e inglés)
├─ scripts/              generar-setup.ps1: crea el setup de Windows en tu PC
└─ .github/workflows/    Instaladores, versión web y releases (todo manual)
```

### Publicar una versión

1. Sube la versión en `package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json` y `APP_VERSION` en `src/app.js`.
2. Anota los cambios en [CHANGELOG.md](CHANGELOG.md) y [CHANGELOG.en.md](CHANGELOG.en.md).
3. Sube los cambios a `main` y, en GitHub, ve a **Actions → «Publicar versión» → «Run workflow»**.
4. GitHub Actions compila los instaladores de Windows, macOS y Linux y crea un **borrador de release** con la etiqueta `v<versión>`. Revísalo y publícalo desde la pestaña Releases.

Los workflows **solo se ejecutan a mano**. Para probar un instalador de Windows sin publicar nada, usa **Actions → «Compilar» → «Run workflow»** y elige la rama; el instalador queda como artefacto en esa ejecución.

### Versión web (GitHub Pages)

`.github/workflows/web.yml` publica la carpeta `src/` en GitHub Pages. Es gratis en un repositorio público y **solo se ejecuta a mano**.

1. Una sola vez: **Settings → Pages → Source: GitHub Actions**.
2. Cada vez que quieras actualizar la web: **Actions → «Publicar web» → Run workflow**.
3. Queda en https://salvamn.github.io/text-to-tile/.

### Actualizaciones automáticas

La app usa el actualizador de Tauri: busca `latest.json` en el último release, descarga el instalador nuevo, revisa su firma y se reinicia. Para activarlo hace falta una clave de firma, **una sola vez**:

1. Genera la clave en tu PC (te pedirá una contraseña; guárdala):

   ```powershell
   npm run tauri signer generate -- -w "$HOME\.tauri\text-to-tile.key"
   ```

2. Copia el contenido de `text-to-tile.key.pub` en `src-tauri/tauri.conf.json`, en `plugins.updater.pubkey`.
3. Guarda la clave privada y su contraseña como secretos del repositorio (**Settings → Secrets and variables → Actions**), o con GitHub CLI:

   ```powershell
   Get-Content "$HOME\.tauri\text-to-tile.key" -Raw | gh secret set TAURI_SIGNING_PRIVATE_KEY
   gh secret set TAURI_SIGNING_PRIVATE_KEY_PASSWORD
   ```

4. Desde entonces, «Publicar versión» firma los instaladores y sube `latest.json`.

**No pierdas la clave privada:** sin ella, las copias instaladas ya no podrán actualizarse solas. Solo se actualizan las versiones que ya traen la clave pública, así que la primera versión con la clave hay que instalarla a mano. Mientras `pubkey` esté vacío, la app no busca actualizaciones y «Publicar versión» funciona igual que antes. El script `generar-setup.ps1` no firma nada.

## Contribuir

¡Las mejoras son bienvenidas! Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un pull request.

## Licencia

Text to Tile se publica bajo la **[Licencia de Código Disponible de Cleridor](LICENSE)**:

| Puedes | No puedes (sin permiso escrito) |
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
