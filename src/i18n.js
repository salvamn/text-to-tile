/*!
 * Text to Tile — idiomas (español original, inglés como segunda lengua).
 * Hecho por Cleridor · https://cleridor.cl
 * © 2026 Cleridor. Licencia de código disponible: ver el archivo LICENSE.
 *
 * La interfaz está escrita en español. Cuando se elige inglés, este archivo
 * traduce cada texto visible (y los que aparecen después: avisos, listas,
 * mensajes) usando el diccionario de abajo. Para agregar un texto nuevo basta
 * con sumarlo a EN (texto fijo) o a PATTERNS (texto con números o nombres).
 */
'use strict';
(function () {
  const KEY = 'text-to-tile-lang';
  let lang = 'es';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'es'; } catch (e) { /* sin almacenamiento */ }

  // ---------------------------------------------------------------- textos fijos
  const EN = {
    // Proyectos y pantalla de inicio
    "1 tile": "1 tile",
    "Tu proyecto se guarda solo mientras trabajas; con «Proyectos» vuelves a la lista. Para practicar, «Ejemplo» abre 6 piezas de suelo de bosque y una escena armada con ellas, como prueba que no toca tus proyectos.": "Your project saves itself while you work; “Projects” takes you back to the list. To practice, “Sample” opens 6 forest ground pieces and a scene built with them, as a test that does not touch your projects.",
    "Nuevo proyecto": "New project",
    "Ponle nombre, tamaño de tile y paleta": "Give it a name, tile size and palette",
    "Solo probar": "Just try",
    "Una mesa libre que no se guarda. Si te gusta, la guardas como proyecto.": "A free workspace that is not saved. If you like it, save it as a project.",
    "Abrir archivo .json": "Open .json file",
    "Un proyecto guardado en otra parte": "A project saved somewhere else",
    "Manual": "Manual",
    "Cómo empezar desde cero": "How to start from scratch",
    "Tus proyectos": "Your projects",
    "Buscar proyecto…": "Search projects…",
    "Buscar proyecto": "Search projects",
    "Todavía no tienes proyectos. Crea uno nuevo o entra a «Solo probar».": "You have no projects yet. Create a new one or open “Just try”.",
    "Renombrar": "Rename",
    "Exportar .json": "Export .json",
    "Por ejemplo: Bosques de Legis": "For example: Forests of Legis",
    "Tamaño de cada tile": "Size of each tile",
    "Otro…": "Other…",
    "Paleta para empezar": "Starting palette",
    "Desde un archivo .json": "From a .json file",
    "Usa la paleta de otro proyecto o de tu biblia de arte": "Use the palette of another project or your art bible",
    "Vacía": "Empty",
    "Agregas los colores tú": "You add the colors",
    "Crear proyecto": "Create project",
    "Renombrar proyecto": "Rename project",
    "Guardar": "Save",
    "¿Borrar proyecto?": "Delete project?",
    "Proyectos": "Projects",
    "Volver a tus proyectos": "Back to your projects",
    "Guardar como proyecto": "Save as project",
    "Guarda esta prueba en tu lista de proyectos": "Saves this test to your project list",
    "Crea un proyecto nuevo con nombre, tamaño y paleta": "Create a new project with a name, size and palette",
    "Abre el proyecto de ejemplo como prueba, sin tocar tu proyecto": "Open the sample project as a test, without touching your project",
    "no existe": "does not exist",
    "No se pudo guardar el proyecto:": "Could not save the project:",
    "Prueba sin guardar: no aparece en tus proyectos": "Unsaved test: it is not in your projects",
    "No se pudo guardar": "Could not save",
    "Guardando…": "Saving…",
    "Guardado": "Saved",
    "Lienzo en blanco. Pinta en el lienzo o escribe un mapa de letras aquí.": "Blank canvas. Paint on the canvas or write a letter map here.",
    "No pude abrir el proyecto:": "Could not open the project:",
    "hace un momento": "just now",
    "ayer": "yesterday",
    "No pude leer tus proyectos:": "Could not read your projects:",
    "Más opciones": "More options",
    "Se borra su carpeta en Documentos › Text to Tile. No se puede deshacer.": "Its folder in Documents › Text to Tile is deleted. This cannot be undone.",
    "Se borra de este navegador. No se puede deshacer.": "It is deleted from this browser. This cannot be undone.",
    "Proyecto borrado": "Project deleted",
    "No se pudo borrar:": "Could not delete:",
    "Se guarda solo en este navegador.": "It is saved automatically in this browser.",
    "Ese archivo no trae una paleta de Text to Tile": "That file has no Text to Tile palette",
    "Escribe un nombre para el proyecto": "Write a name for the project",
    "Cambiar nombre": "Rename",
    "Escribe un nombre": "Write a name",
    "Nombre cambiado": "Name changed",
    "Mi proyecto": "My project",
    "Proyecto de ejemplo abierto en «Solo probar». Tus proyectos no cambian.": "Sample project opened in “Just try”. Your projects are unchanged.",
    "Proyecto «⟨⟩» creado": "Project “⟨⟩” created",
    "hace ⟨⟩ min": "⟨⟩ min ago",
    "hace ⟨⟩ h": "⟨⟩ h ago",
    "⟨⟩ tiles": "⟨⟩ tiles",
    "¿Borrar «⟨⟩»?": "Delete “⟨⟩”?",
    "Copia creada: ⟨⟩": "Copy created: ⟨⟩",
    "Se guarda solo en ⟨⟩": "It is saved automatically in ⟨⟩",
    "⟨⟩ colores de ⟨⟩": "⟨⟩ colors from ⟨⟩",
    "Guardado como «⟨⟩»": "Saved as “⟨⟩”",
    // Encabezado, pie y acerca de
    'Escribe el tile con letras, elige los colores y exporta el tileset.': 'Write the tile with letters, pick the colors and export the tileset.',
    'Deshacer (Ctrl+Z)': 'Undo (Ctrl+Z)', '↶ Deshacer': '↶ Undo', 'Deshacer': 'Undo', 'Rehacer': 'Redo',
    'Rehacer (Ctrl+Y)': 'Redo (Ctrl+Y)', '↷ Rehacer': '↷ Redo',
    'Muestra la guía de primeros pasos': 'Show the getting started guide', 'Guía': 'Guide',
    'Carga el proyecto de ejemplo (se puede deshacer)': 'Load the sample project (can be undone)', 'Ejemplo': 'Sample',
    'Empieza un proyecto en blanco (se puede deshacer)': 'Start a blank project (can be undone)', 'Nuevo': 'New',
    'Atajos': 'Shortcuts', 'Versión, licencia y créditos': 'Version, license and credits', 'Acerca de': 'About',
    'Idioma': 'Language',
    'Hecho por': 'Made by', 'Logo de Cleridor': 'Cleridor logo', 'Versión': 'Version',
    'Crea tiles y tilesets de pixel art escribiendo letras y eligiendo colores, sin necesidad de saber dibujar.': 'Create pixel art tiles and tilesets by typing letters and picking colors, no drawing skills needed.',
    'Hecho por Cleridor': 'Made by Cleridor',
    'Licencia:': 'License:',
    'código disponible de Cleridor. Puedes usar Text to Tile gratis, también para juegos comerciales, y todo lo que crees con él es tuyo. Puedes ver el código y proponer mejoras, pero no redistribuirlo, venderlo ni publicarlo como propio. Detalles en el archivo LICENSE.': 'Cleridor source-available license. You can use Text to Tile for free, also for commercial games, and everything you create with it is yours. You can read the code and propose improvements, but not redistribute it, sell it or publish it as your own. Details in the LICENSE file.',
    'Componentes de terceros:': 'Third-party components:',
    'Fuentes Figtree y JetBrains Mono (SIL Open Font License 1.1)': 'Figtree and JetBrains Mono fonts (SIL Open Font License 1.1)',
    'Íconos Lucide (ISC)': 'Lucide icons (ISC)',
    'Paletas PICO-8, Sweetie 16 y Endesga 32 (colores publicados en lospec.com)': 'PICO-8, Sweetie 16 and Endesga 32 palettes (colors published on lospec.com)',
    '© 2026 Cleridor. «Text to Tile», «Cleridor» y sus logos son marcas de Cleridor.': '© 2026 Cleridor. “Text to Tile”, “Cleridor” and their logos are trademarks of Cleridor.',
    'Cerrar': 'Close',

    // Tamaño y herramientas
    'Tamaño del tile': 'Tile size', 'Ancho': 'Width', 'Alto': 'Height', 'Aplicar': 'Apply',
    'Al cambiar el tamaño se conserva el dibujo desde la esquina superior izquierda.': 'Resizing keeps the drawing from the top-left corner.',
    'Herramientas': 'Tools',
    'Lápiz (B)': 'Pencil (B)', '✎ Lápiz': '✎ Pencil',
    'Borrador (E)': 'Eraser (E)', '⌫ Borrar': '⌫ Erase',
    'Relleno (G)': 'Fill (G)', '▧ Relleno': '▧ Fill',
    'Cuentagotas (I)': 'Eyedropper (I)', '⊙ Tomar': '⊙ Pick',
    'Línea (L): arrastra de un punto a otro': 'Line (L): drag from one point to another', '╱ Línea': '╱ Line',
    'Rectángulo (R): arrastra de esquina a esquina': 'Rectangle (R): drag from corner to corner', '▭ Rect.': '▭ Rect.',
    'Rectángulo relleno o solo borde': 'Filled rectangle or outline only',
    '■ Relleno: no': '■ Filled: no', '■ Relleno: sí': '■ Filled: yes',
    'Espejo': 'Mirror',
    'Espejo horizontal (M): lo que pintas a un lado se copia al otro': 'Horizontal mirror (M): what you paint on one side is copied to the other',
    '⇹ Horizontal': '⇹ Horizontal',
    'Espejo vertical (N): copia arriba/abajo': 'Vertical mirror (N): copies top/bottom', '⇳ Vertical': '⇳ Vertical',
    'Desplazar a la izquierda (con vuelta)': 'Shift left (wraps around)', 'Desplazar arriba': 'Shift up',
    'Desplazar abajo': 'Shift down', 'Desplazar a la derecha': 'Shift right',
    'Desplaza medio tile para revisar las costuras en el centro': 'Shift half a tile to check the seams in the middle',
    '½ Centro': '½ Center', 'Voltear horizontal': 'Flip horizontally', 'Voltear vertical': 'Flip vertically',
    'Limpiar lienzo': 'Clear canvas',
    'Clic izquierdo pinta con el color activo, clic derecho borra (pone «.»).': 'Left click paints with the active color, right click erases (sets “.”).',

    // Paletas
    'Paletas (mismo dibujo, otros colores)': 'Palettes (same drawing, other colors)',
    'Paleta activa': 'Active palette', 'Paleta anterior ([)': 'Previous palette ([)', 'Paleta siguiente (])': 'Next palette (])',
    'Nombre de la paleta': 'Palette name',
    'Copia la paleta actual para cambiarle los colores': 'Copy the current palette to change its colors',
    'Duplicar': 'Duplicate', 'Eliminar esta paleta': 'Delete this palette',
    'Colores con símbolos': 'Colors with symbols', '+ Añadir color': '+ Add color',
    'Cargar «Bosque Oscuro»': 'Load “Dark Forest”',
    'Añade las paletas de ejemplo Nieve y Cueva de cristal': 'Add the sample palettes Snow and Crystal Cave',
    '+ Nieve y Cueva': '+ Snow and Cave',
    'Paletas conocidas': 'Known palettes', 'Paleta conocida': 'Known palette',
    'Crea una paleta nueva con tus mismas letras, cada color cambiado por el más parecido de esta paleta': 'Create a new palette with your same letters, each color replaced by the closest one in this palette',
    'Adaptar mi paleta': 'Adapt my palette',
    'Agrega todos estos colores como símbolos nuevos': 'Add all these colors as new symbols', 'Añadir todos': 'Add all',
    'Clic en un color: se lo pone al símbolo activo (': 'Click a color: it is set on the active symbol (',
    '). Mayús+clic: lo agrega como símbolo nuevo.': '). Shift+click: adds it as a new symbol.',
    'Las letras son las mismas en todas las paletas: cambiar de paleta recolorea el lienzo, la bandeja y la escena. Añadir, renombrar o borrar un símbolo afecta a todas; el color y el nombre, solo a la actual.': 'Letters are the same in every palette: switching palettes recolors the canvas, the tray and the scene. Adding, renaming or deleting a symbol affects all of them; the color and the name, only the current one.',
    'Transparente / Vacío': 'Transparent / Empty', 'Reservado': 'Reserved',
    'Color de': 'Color of', 'Símbolo': 'Symbol', 'Código hex': 'Hex code', 'Eliminar color': 'Delete color',
    'Nombre (opcional)': 'Name (optional)', 'Nombre': 'Name',

    // Guía
    'Primeros pasos': 'Getting started',
    'Este es un proyecto de ejemplo: 6 piezas de suelo de bosque (3 que encajan en horizontal y 3 en vertical) y una escena armada con ellas. Juega con él; con «Nuevo» empiezas en blanco y con «Ejemplo» vuelves aquí.': 'This is a sample project: 6 forest ground pieces (3 that fit horizontally and 3 vertically) and a scene built with them. Play with it; “New” starts a blank project and “Sample” brings you back here.',
    'Ocultar la guía (vuelve con el botón Guía)': 'Hide the guide (bring it back with the Guide button)', 'Ocultar': 'Hide',
    'Ver dónde': 'Show me',
    'Cada color tiene una': 'Each color has a', 'letra': 'letter',
    '. Cambia un color y todo el dibujo se recolorea; prueba otra paleta con las flechas de «Paletas».': '. Change a color and the whole drawing is recolored; try another palette with the arrows in “Palettes”.',
    'El tile es un': 'The tile is a', 'mapa de letras': 'letter map',
    '. Cambia algunas letras y pulsa «Pintar en el lienzo».': '. Change some letters and press “Paint on canvas”.',
    'Retoca a mano': 'Touch up by hand',
    ': clic pinta con el color activo, clic derecho borra. Ctrl+Z deshace.': ': click paints with the active color, right click erases. Ctrl+Z undoes.',
    'La': 'The', 'vista previa': 'preview',
    'repite el tile (3×3 o 1×3) para ver si encaja sin costuras.': 'repeats the tile (3×3 or 1×3) to check that it fits without seams.',
    'Guarda tiles en la': 'Save tiles to the', 'bandeja': 'tray',
    ': forman la hoja (tileset) que usará tu juego.': ': they form the sheet (tileset) your game will use.',
    'Arma un': 'Build a', 'nivel de prueba': 'test level',
    ': elige un tile en la bandeja y haz clic en la escena para colocarlo.': ': pick a tile in the tray and click on the scene to place it.',
    'Exporta': 'Export',
    'PNG o el paquete para Flame/Tiled, y guarda tu proyecto en .json.': 'PNG or the Flame/Tiled package, and save your project as .json.',

    // Pestañas y lienzo
    'Secciones del centro': 'Center sections', '✎ Tile y texto': '✎ Tile and text', '▦ Escena': '▦ Scene', '◩ Autotile': '◩ Autotile',
    'Zoom': 'Zoom', 'Alejar (-)': 'Zoom out (-)', 'Acercar (+)': 'Zoom in (+)', 'Ajustar': 'Fit',
    'Cuadrícula': 'Grid', 'Ver letras': 'Show letters',
    'Pasa el ratón sobre el lienzo para ver la posición.': 'Hover over the canvas to see the position.',
    'Transparente': 'Transparent', '(no está en la paleta)': '(not in the palette)',

    // Animación
    'Cuadros de animación': 'Animation frames',
    'Nuevo cuadro copiando el actual': 'New frame copying the current one', '+ Cuadro': '+ Frame',
    'Nuevo cuadro vacío': 'New empty frame', '+ Vacío': '+ Empty',
    'Mover a la izquierda': 'Move left', 'Mover a la derecha': 'Move right',
    'Eliminar cuadro': 'Delete frame', 'Papel cebolla': 'Onion skin',
    '▶ Reproducir': '▶ Play', '■ Detener': '■ Stop', 'Velocidad': 'Speed', 'cuadros/s': 'frames/s',
    'Guarda cada cuadro en la bandeja y los marca como un tile animado': 'Save each frame to the tray and mark them as an animated tile',
    'Enviar a la bandeja como animación': 'Send to tray as animation',
    'Tira PNG': 'PNG strip', 'Tira escalada': 'Scaled strip',
    'Cada cuadro es una copia del tile que puedes retocar (agua, antorchas, pasto moviéndose). Teclas': 'Each frame is a copy of the tile you can touch up (water, torches, swaying grass). Keys',
    'para pasar de cuadro. Al enviarlos a la bandeja quedan como tile animado: se mueven en la Vista de escena y viajan en el paquete Flame/Tiled.': 'move between frames. Once sent to the tray they become an animated tile: they move in the Scene view and travel in the Flame/Tiled package.',
    'Cuadro': 'Frame',

    // Mapa de texto
    'Mapa de texto': 'Text map',
    'Lo que pintas en el lienzo se escribe solo en el texto, y lo que escribes se pinta solo al dejar de escribir': 'What you paint on the canvas is written into the text, and what you type is painted when you stop typing',
    'En vivo': 'Live', 'Ajustar tamaño al texto': 'Fit size to text',
    'Prefijo «Fila N:»': '“Row N:” prefix', 'Separar con espacios': 'Separate with spaces',
    'Cambiar': 'Replace', 'Símbolo a buscar': 'Symbol to find',
    'Invertir: buscar el otro símbolo': 'Swap: search for the other symbol', 'Símbolo nuevo': 'New symbol',
    'Dónde cambiar': 'Where to replace', 'en este cuadro': 'in this frame', 'en todos los cuadros': 'in all frames',
    'en cuadros y bandeja': 'in frames and tray', 'Las A pasan a O y las O pasan a A': 'A becomes O and O becomes A',
    'Intercambiar': 'Swap', '▼ Pintar en el lienzo': '▼ Paint on canvas',
    '▲ Generar texto desde el lienzo': '▲ Generate text from canvas', 'Copiar texto': 'Copy text',
    'Mapa de ejemplo': 'Sample map',
    'Con «En vivo» activo, lo que pintas aparece en el texto y lo que escribes se pinta al dejar de escribir. Acepta «Fila 0:», «Row 0:», «0:», espacios o filas entre comillas. «.» es transparente.': 'With “Live” on, what you paint shows up in the text and what you type is painted when you stop typing. Accepts “Row 0:”, “Fila 0:”, “0:”, spaces or quoted rows. “.” is transparent.',
    'Escribe el símbolo a buscar («.» es transparente).': 'Type the symbol to find (“.” is transparent).',
    'Texto actualizado desde el lienzo.': 'Text updated from the canvas.',
    'Algunas filas eran más cortas y se completaron con «.».': 'Some rows were shorter and were filled with “.”.',
    'No encontré filas con símbolos. Pega un mapa como «Fila 0: . . L L».': 'No rows with symbols found. Paste a map like “Row 0: . . L L”.',
    'Fila': 'Row',
    '// Cada letra es un color de la paleta y «.» es transparente.': '// Each letter is a palette color and “.” is transparent.',
    '// Cambia letras y pulsa «Pintar en el lienzo» (o Ctrl+Enter).': '// Change letters and press “Paint on canvas” (or Ctrl+Enter).',

    // Autotile (oculto)
    'Autotile (terreno automático)': 'Autotile (automatic terrain)', 'Formato': 'Format',
    '47 tiles · completo (esquinas interiores)': '47 tiles · complete (inner corners)', '16 tiles · solo lados (más simple)': '16 tiles · sides only (simpler)',
    'Relleno (interior)': 'Fill (interior)', 'Filas de tapa a quitar del relleno': 'Cap rows to remove from the fill',
    'Busca cuántas filas de arriba son pasto/tapa': 'Find how many top rows are grass/cap', 'Auto': 'Auto',
    'Superficie (cuando arriba hay aire)': 'Surface (when there is air above)', 'Contorno': 'Outline',
    'Símbolo de contorno': 'Outline symbol', 'Grosor del contorno': 'Outline thickness', 'Grosor (0 = sin contorno)': 'Thickness (0 = no outline)',
    'Esquinas redondeadas (px)': 'Rounded corners (px)', 'Nombre del terreno': 'Terrain name', 'Generar prueba': 'Generate preview',
    'Añadir a la bandeja y crear terreno': 'Add to tray and create terrain',
    'Con el ejemplo: relleno = lienzo, tapa = 5 filas (el pasto), superficie = lienzo. La prueba muestra un terreno de ejemplo armado solo con las piezas generadas; revísala antes de añadirla. Después, en la Vista de escena, elige el pincel del terreno y pinta: las esquinas y bordes se ponen solos.': 'With the sample: fill = canvas, cap = 5 rows (the grass), surface = canvas. The preview shows a sample terrain built only from the generated pieces; check it before adding it. Then, in the Scene view, pick the terrain brush and paint: corners and edges are placed automatically.',
    'Lienzo actual': 'Current canvas', 'Igual que el relleno, con contorno': 'Same as the fill, with outline',
    'Terreno': 'Terrain', 'Pieza': 'Piece',

    // Set de terreno
    '◩ Terreno': '◩ Terrain', 'Set de terreno': 'Terrain set',
    'A partir de un tile de suelo con pasto arriba se crean las 16 piezas para armar niveles: bloque 3×3, pilar, plataforma y bloque suelto. Después pintas en la escena y cada celda elige su pieza sola.': 'From a ground tile with grass on top, the 16 pieces to build levels are created: 3×3 block, pillar, platform and single block. Then you paint on the scene and each cell picks its own piece.',
    'Tile de suelo (con pasto arriba)': 'Ground tile (with grass on top)', 'Filas de pasto': 'Grass rows',
    'Detecta cuántas filas de arriba son pasto': 'Detect how many top rows are grass', 'Interior': 'Interior',
    'Automático (tierra del mismo tile)': 'Automatic (dirt from the same tile)', 'Tile': 'Tile',
    'Añadir a la bandeja y crear pincel': 'Add to tray and create brush',
    'La prueba muestra un nivel de ejemplo armado solo con las piezas generadas: revísalo antes de añadirlo. Si el pasto queda cortado, ajusta «Filas de pasto». Al añadirlo, en la pestaña Escena aparece el pincel del terreno.': 'The preview shows a sample level built only with the generated pieces: check it before adding it. If the grass looks cut, adjust “Grass rows”. Once added, the terrain brush shows up in the Scene tab.',
    'Suelo de bosque': 'Forest ground',
    'arriba izq': 'top left', 'arriba': 'top', 'arriba der': 'top right', 'izq': 'left', 'centro': 'center', 'der': 'right',
    'abajo izq': 'bottom left', 'abajo': 'bottom', 'abajo der': 'bottom right',
    'pilar arriba': 'pillar top', 'pilar medio': 'pillar middle', 'pilar abajo': 'pillar bottom',
    'plataforma izq': 'platform left', 'plataforma centro': 'platform center', 'plataforma der': 'platform right', 'bloque suelto': 'single block',

    // Escena
    'Vista de escena': 'Scene view', 'celdas': 'cells', 'Pincel de la escena': 'Scene brush',
    'Llena la fila de abajo con el pincel elegido': 'Fill the bottom row with the chosen brush', 'Llenar suelo': 'Fill floor',
    'Vaciar escena': 'Clear scene', 'Escena PNG': 'Scene PNG',
    'Haz clic en un tile de la bandeja (derecha) y luego clic o arrastra aquí para colocarlo; clic derecho para quitarlo. Esta escena se exporta como mapa': 'Click a tile in the tray (right) and then click or drag here to place it; right click removes it. This scene is exported as a',
    'Haz clic en un tile de la bandeja (derecha) y luego clic o arrastra aquí para colocarlo; clic derecho para quitarlo. Con «Capa: frente» pones decoración encima del fondo. Esta escena se exporta como mapa': 'Click a tile in the tray (right) and then click or drag here to place it; right click removes it. With “Layer: front” you place decoration on top of the background. This scene is exported as a',
    'y': 'and',
    'en el paquete para Flame/Tiled.': 'map in the Flame/Tiled package.',
    'Pincel: tile elegido de la bandeja': 'Brush: tile chosen in the tray',
    'Guarda un tile en la bandeja para colocarlo aquí': 'Save a tile to the tray to place it here',
    'Pintando terreno: los bordes se ajustan solos': 'Painting terrain: edges adjust automatically',

    // Vista previa, bandeja y variantes
    'Vista previa en mosaico': 'Tiled preview', '1 × 3 horizontal': '1 × 3 horizontal', 'Marcar bordes': 'Mark edges',
    'Si ves cortes donde se juntan los tiles, usa «½ Centro» para llevar la costura al medio y retocarla.': 'If you see cuts where the tiles meet, use “½ Center” to bring the seam to the middle and touch it up.',
    'Secciones de la derecha': 'Right sections', 'Bandeja': 'Tray', 'Variantes': 'Variants', 'Exportar': 'Export',
    'Bandeja de tileset': 'Tileset tray', '+ Guardar tile actual': '+ Save current tile', 'Columnas': 'Columns',
    'Todavía no hay tiles en la bandeja.': 'There are no tiles in the tray yet.', 'También con doble clic': 'Also with double click',
    'Editar': 'Edit', 'Reemplazar': 'Replace', 'Eliminar': 'Delete', '· animación': '· animation',
    'Variantes al azar': 'Random variants', 'Cantidad': 'Amount', 'Cambio': 'Change', 'Intensidad': 'Intensity',
    'No tocar los bordes': 'Keep edges', 'No tocar transparencias': 'Keep transparency',
    'Generar variantes': 'Generate variants', 'Añadir marcadas a la bandeja': 'Add selected to tray',
    'Agrega las marcadas como cuadros después del actual': 'Add the selected ones as frames after the current one',
    'Usar como cuadros': 'Use as frames',
    'Parten del lienzo actual y mueven algunos píxeles hacia sus vecinos, sin inventar colores. Clic marca o desmarca; doble clic abre la variante en el lienzo. Con «No tocar los bordes» siguen encajando sin costuras.': 'They start from the current canvas and move some pixels towards their neighbors, without inventing colors. Click selects or deselects; double click opens the variant on the canvas. With “Keep edges” they still fit without seams.',
    'Clic: marcar · doble clic: abrir en el lienzo': 'Click: select · double click: open on canvas',

    // Exportar y proyecto
    'Escala': 'Scale', 'Tile PNG (real)': 'Tile PNG (actual size)', 'Tile PNG escalado': 'Scaled tile PNG',
    'Tileset PNG': 'Tileset PNG', 'Tileset escalado': 'Scaled tileset', 'Para Flame / Tiled': 'For Flame / Tiled',
    'Paquete Flame/Tiled (.zip)': 'Flame/Tiled package (.zip)', 'Copiar .tmx': 'Copy .tmx', 'Copiar código Dart': 'Copy Dart code',
    'Incluir el tileset en todas las paletas': 'Include the tileset in every palette',
    'El .zip trae el tileset PNG, el': 'The .zip includes the tileset PNG, the', ', el mapa': ', the',
    'de la escena y un LEEME con dónde va cada archivo.': 'map of the scene and a README with where each file goes.',
    'Proyecto': 'Project', 'Guardar .json': 'Save .json', 'Abrir .json': 'Open .json', 'Copiar proyecto como JSON': 'Copy project as JSON',
    'El tileset sale sin márgenes ni espacios: en Godot o LDtk usa celdas del mismo tamaño que el tile. Tu trabajo también se guarda solo en este navegador.': 'The tileset has no margins or spacing: in Godot or LDtk use cells the same size as the tile. Your work is also saved automatically on this computer.',
    'Proyecto de Text to Tile': 'Text to Tile project',
    'Texto': 'Text', 'Mapa .tmx': '.tmx map', 'Código Dart': 'Dart code', 'Proyecto JSON': 'JSON project',
    'LEEME.txt': 'README.txt', 'paletas': 'palettes',

    // Pegar / abrir
    '📂 Abrir': '📂 Open', '📋 Pegar JSON': '📋 Paste JSON',
    'Abrir un proyecto .json (Ctrl+O)': 'Open a .json project (Ctrl+O)',
    'Pega un proyecto JSON o un mapa de texto (Ctrl+Shift+V)': 'Paste a JSON project or a text map (Ctrl+Shift+V)',
    'Pegar proyecto o mapa': 'Paste project or map',
    'Pega aquí un proyecto JSON de Text to Tile (por ejemplo, el que te dio una IA o el de «Copiar proyecto como JSON») o un mapa de texto.': 'Paste a Text to Tile JSON project here (for example, one an AI gave you or the one from “Copy project as JSON”) or a text map.',
    'Añadir a la bandeja': 'Add to the tray', 'suma sus tiles a los que ya tienes, con sus colores.': 'adds its tiles to the ones you already have, with their colors.',
    'Reemplazar proyecto': 'Replace project', 'lo abre como un proyecto nuevo.': 'opens it as a new project.',
    'Añadir a la bandeja (Ctrl+Enter)': 'Add to the tray (Ctrl+Enter)', 'Abre lo pegado como proyecto nuevo (se puede deshacer)': 'Opens what you pasted as a new project (can be undone)',
    '1 tile añadido a la bandeja': '1 tile added to the tray',
    'No encontré tiles para añadir.': 'No tiles found to add.', 'No encontré filas en ese mapa.': 'No rows found in that map.',
    'fuera de los cuadros de texto: suma a la bandeja los tiles del JSON copiado': 'outside text boxes: adds the copied JSON tiles to the tray',
    'Cancelar': 'Cancel', 'Cargar (Ctrl+Enter)': 'Load (Ctrl+Enter)',
    'Pega algo primero.': 'Paste something first.', 'El JSON tiene un error:': 'The JSON has an error:',
    'Ese JSON no es un proyecto de Text to Tile (le falta "map").': 'That JSON is not a Text to Tile project (it has no "map").',
    'No pude cargar ese proyecto:': 'Could not load that project:',
    'Proyecto pegado': 'Project pasted', 'Mapa de texto pegado': 'Text map pasted',
    'abrir proyecto ·': 'open project ·', 'pegar JSON': 'paste JSON',
    'fuera de los cuadros de texto: carga el proyecto JSON copiado': 'outside text boxes: loads the copied JSON project',

    // Pedir a una IA
    '✨ Pedir a una IA': '✨ Ask an AI', 'Pedir a una': 'Ask an', 'IA': 'AI', 'Arma el pedido para una IA con tu paleta y tamaño': 'Builds a request for an AI with your palette and size',
    'Pedir un tile a una IA': 'Ask an AI for a tile',
    'Describe lo que quieres y copia el pedido en ChatGPT, Claude, Gemini u otra IA. El pedido ya lleva tu tamaño, tu paleta y el formato que Text to Tile entiende. Luego pega la respuesta con': 'Describe what you want and copy the request into ChatGPT, Claude, Gemini or another AI. The request already includes your size, your palette and the format Text to Tile understands. Then paste the answer with',
    '¿Qué quieres?': 'What do you want?', 'Ej.: suelo de pasto de bosque oscuro con algunas flores': 'E.g.: dark forest grass ground with a few flowers',
    'Qué pedir': 'What to ask for', 'Un tile': 'One tile', 'Set de terreno (9 piezas: bordes, esquinas y centro)': 'Terrain set (9 pieces: edges, corners and center)',
    'Variantes del mismo tile': 'Variants of the same tile', 'Animación (cuadros)': 'Animation (frames)', 'Cantidad': 'Amount', 'Paleta': 'Palette',
    'Usar mi paleta actual': 'Use my current palette', 'Que la IA proponga una': 'Let the AI propose one', 'Colores a proponer': 'Colors to propose',
    'Formato de la respuesta': 'Answer format', 'JSON (lo más fácil de pegar)': 'JSON (easiest to paste)', 'Mapas de texto': 'Text maps',
    'Que se repita sin cortes (bordes que encajan)': 'Tile without seams (matching edges)',
    'Cerrar': 'Close', '📋 Ya tengo la respuesta': '📋 I have the answer', 'Copiar pedido': 'Copy request', 'Pedido para la IA': 'AI request',
    'en tiles grandes las IA se equivocan más: si falla, prueba con 16×16': 'AIs make more mistakes on big tiles: if it fails, try 16×16',

    // Generar y revisar
    'Generar y revisar': 'Generate and check', 'Receta': 'Recipe', 'Receta: el tipo de tile a crear': 'Recipe: the kind of tile to create',
    'Colores': 'Colors', 'Colores del bioma': 'Biome colors', 'Colores de la receta': 'Recipe colors',
    'Suelo con pasto': 'Grass-topped ground', 'Pasto': 'Grass', 'Tierra': 'Dirt', 'Piedra': 'Stone', 'Ladrillo': 'Brick', 'Agua': 'Water',
    'Arena': 'Sand', 'Madera': 'Wood', 'Nieve': 'Snow', 'Lava': 'Lava', 'Junta': 'Mortar', 'Flor': 'Flower',
    'Desierto': 'Desert', 'Cueva de cristal': 'Crystal cave', 'Volcán': 'Volcano', 'Pantano': 'Swamp', 'Bosque': 'Forest',
    'sombra': 'shadow', 'base': 'base', 'medio': 'mid', 'luz': 'light',
    '✦ Crear tile': '✦ Create tile', 'Crea el tile en el lienzo, del tamaño actual, con colores de tu paleta o nuevos': 'Creates the tile on the canvas, at the current size, with colors from your palette or new ones',
    '🎲 Otra': '🎲 Another', 'Otra versión de la misma receta': 'Another version of the same recipe',
    '🌲 Pack de bioma': '🌲 Biome pack', 'Añade a la bandeja un set completo del bioma elegido: suelo, tierra, piedra, ladrillo, agua o lava y más': 'Adds a full set of the chosen biome to the tray: ground, dirt, stone, brick, water or lava and more',
    '☀ Sombrear': '☀ Shade', 'Agrega luz arriba a la izquierda y sombra abajo a la derecha donde el dibujo toca lo transparente': 'Adds light at the top left and shadow at the bottom right where the drawing touches transparency',
    '◻ Contorno': '◻ Outline', 'Dibuja un contorno oscuro alrededor del dibujo': 'Draws a dark outline around the drawing',
    '🔍 Revisar': '🔍 Check', 'Busca problemas comunes: bordes que no encajan, píxeles sueltos, colores casi iguales': 'Looks for common problems: edges that do not match, stray pixels, nearly identical colors',
    'Las recetas se repiten sin cortes. Todo se puede deshacer con Ctrl+Z.': 'Recipes tile without seams. Everything can be undone with Ctrl+Z.',
    'Revisión del tile': 'Tile check', 'Limpiar sueltos': 'Clean up stray pixels',
    'No hay bordes que sombrear: el sombreado actúa donde el dibujo toca lo transparente.': 'No edges to shade: shading works where the drawing touches transparency.',
    'No hay espacio transparente alrededor del dibujo para el contorno.': 'There is no transparent space around the drawing for the outline.',
    'El tile está vacío.': 'The tile is empty.', 'Todo bien: no encontré problemas.': 'All good: no problems found.',
    'Poco contraste: los colores usados tienen un brillo muy parecido. Prueba «☀ Sombrear».': 'Low contrast: the colors used have very similar brightness. Try “☀ Shade”.',

    // Escena: capas, sellos y niveles
    'Capa': 'Layer', 'Capa donde se pintan los tiles: el frente queda encima del fondo (árboles, rocas, decoración)': 'Layer where tiles are painted: the front goes on top of the background (trees, rocks, decoration)',
    'Capa: fondo': 'Layer: background', 'Capa: frente': 'Layer: front',
    '▣ Crear sello': '▣ Make stamp', 'Arrastra sobre la escena para guardar una zona como sello y repetirla': 'Drag over the scene to save an area as a stamp and repeat it',
    'Borrar sello': 'Delete stamp', 'Sello borrado': 'Stamp deleted', 'Sello': 'Stamp',
    '🎲 Generar nivel': '🎲 Generate level', 'Arma un nivel de plataformas al azar con tu set de terreno o con los tiles de la bandeja': 'Builds a random platform level with your terrain set or the tray tiles',
    'Con «Capa: frente» pones decoración encima del fondo.': 'With “Layer: front” you place decoration on top of the background.',
    'Arrastra sobre la escena para elegir la zona del sello': 'Drag over the scene to choose the stamp area',
    'Sello: haz clic donde va la esquina de arriba a la izquierda': 'Stamp: click where the top left corner goes',
    'Esa zona está vacía: elige una zona con tiles.': 'That area is empty: choose an area with tiles.',
    'Primero crea un set en la pestaña Terreno o guarda tiles en la bandeja.': 'First create a set in the Terrain tab or save tiles to the tray.',
    'Nivel generado con los tiles de la bandeja · crea un set en Terreno para que encajen los bordes': 'Level generated with the tray tiles · create a set in Terrain so the edges match',

    // Importar imagen y Godot
    'Para Godot 4 y LDtk': 'For Godot 4 and LDtk', 'Paquete Godot 4 / LDtk (.zip)': 'Godot 4 / LDtk package (.zip)',
    'Tileset PNG + TileSet .tres de Godot 4 + instrucciones para LDtk': 'Tileset PNG + Godot 4 TileSet .tres + LDtk instructions',
    'Trae el tileset PNG, un': 'Includes the tileset PNG, a', 'listo para un nodo': 'ready for a', 'de Godot 4 y los pasos para usar el PNG en LDtk.': 'node in Godot 4 and the steps to use the PNG in LDtk.',
    '🖼 Importar imagen PNG': '🖼 Import PNG image', 'Convierte una imagen en letras: como tile o cortada en tiles para la bandeja. También puedes arrastrarla a la ventana.': 'Turns an image into letters: as one tile or cut into tiles for the tray. You can also drag it onto the window.',
    'Importar imagen': 'Import image', 'Cómo': 'How', 'Como un tile en el lienzo': 'As one tile on the canvas', 'Cortar en tiles para la bandeja': 'Cut into tiles for the tray',
    'Usar los colores de la imagen': 'Use the image colors', 'Ajustar a mi paleta': 'Match my palette', 'Máximo de colores': 'Maximum colors',
    'Ancho del tile': 'Tile width', 'Alto del tile': 'Tile height', 'Saltar tiles repetidos': 'Skip repeated tiles', 'Importar': 'Import',
    'No pude leer esa imagen.': 'Could not read that image.', 'los bordes que sobran se ignoran': 'leftover edges are ignored',
    'Imagen demasiado grande para un tile: usa «Cortar en tiles»': 'Image too big for one tile: use “Cut into tiles”',
    'Tu paleta está vacía: elige «Usar los colores de la imagen».': 'Your palette is empty: choose “Use the image colors”.',
    'La imagen es más chica que un tile.': 'The image is smaller than one tile.',

    // Selección y tablet
    '⬚ Selec.': '⬚ Select', 'Seleccionar (S): arrastra para elegir una zona y cópiala, córtala o bórrala': 'Select (S): drag to choose an area and copy, cut or delete it',
    'Copiar': 'Copy', 'Cortar': 'Cut', 'Pegar': 'Paste', 'Copiar (Ctrl+C)': 'Copy (Ctrl+C)', 'Cortar (Ctrl+X)': 'Cut (Ctrl+X)',
    'Pegar (Ctrl+V): clic donde va la esquina': 'Paste (Ctrl+V): click where the corner goes', 'Borrar (Supr)': 'Delete (Del)',
    'Haz clic donde va la esquina de arriba a la izquierda · Esc para terminar': 'Click where the top left corner goes · Esc to finish',
    'Arrastra sobre el lienzo para seleccionar': 'Drag over the canvas to select', 'Ctrl+V para pegar': 'Ctrl+V to paste',
    'Primero copia una zona con la herramienta Seleccionar': 'First copy an area with the Select tool',
    'seleccionar ·': 'select ·', 'copiar, cortar y pegar la zona ·': 'copy, cut and paste the area ·', 'borrarla': 'delete it',
    'En tablet: dos dedos para hacer zoom y moverte por el lienzo': 'On a tablet: two fingers to zoom and move around the canvas',

    // Actualizaciones
    'Buscar actualizaciones': 'Check for updates', 'Instalar y reiniciar': 'Install and restart', 'Más tarde': 'Later', 'Instalando…': 'Installing…',
    'Las actualizaciones automáticas solo funcionan en la app instalada.': 'Automatic updates only work in the installed app.',
    'Esta versión todavía no trae las actualizaciones automáticas activadas.': 'This version does not have automatic updates turned on yet.',
    'No pude buscar actualizaciones:': 'Could not check for updates:', 'No se pudo actualizar:': 'Could not update:',

    // Etiquetas sin símbolo (íconos de Lucide)
    'Lápiz': 'Pencil',
    'Borrar': 'Erase',
    'Relleno': 'Fill',
    'Tomar': 'Pick',
    'Línea': 'Line',
    'Rect.': 'Rect.',
    'Relleno: no': 'Filled: no',
    'Relleno: sí': 'Filled: yes',
    'Horizontal': 'Horizontal',
    'Vertical': 'Vertical',
    'Tile y texto': 'Tile and text',
    'Escena': 'Scene',
    'Autotile': 'Autotile',
    'Reproducir': 'Play',
    'Detener': 'Stop',
    'Pintar en el lienzo': 'Paint on canvas',
    'Generar texto desde el lienzo': 'Generate text from canvas',
    'Abrir': 'Open',
    'Pegar JSON': 'Paste JSON',
    'Pedir a una IA': 'Ask an AI',
    'Ya tengo la respuesta': 'I have the answer',
    'Crear tile': 'Create tile',
    'Otra': 'Another',
    'Pack de bioma': 'Biome pack',
    'Sombrear': 'Shade',
    'Revisar': 'Check',
    'Crear sello': 'Make stamp',
    'Generar nivel': 'Generate level',
    'Importar imagen PNG': 'Import PNG image',
    'Selec.': 'Select',
    'Pintar en el lienzo': 'Paint on the canvas',
    'Invertir': 'Swap',
    'Desplazar a la izquierda': 'Shift left',
    'Paleta anterior': 'Previous palette',
    'Paleta siguiente': 'Next palette',
    'Prueba «Sombrear».': 'Try “Shade”.',
    'Poco contraste: los colores usados tienen un brillo muy parecido. Prueba «Sombrear».': 'Low contrast: the colors used have very similar brightness. Try “Shade”.',

    // Manual
    'Manual (PDF)': 'Manual (PDF)', 'Abre el manual completo en PDF, para empezar desde cero': 'Opens the full PDF manual, to start from zero', 'No pude abrir el manual.': 'Could not open the manual.',

    // Números en la escena
    'Números': 'Numbers', 'Muestra en cada celda el número del tile en la bandeja (amarillo: capa de frente)': 'Shows in each cell the tile number in the tray (yellow: front layer)',

    // Candados y piezas de terreno
    'Borra todos los tiles que no tienen candado (se puede deshacer)': 'Deletes every tile without a lock (can be undone)',
    'Elige un tile y pulsa «Candado» para conservarlo (en tiles grandes, también el candado de la esquina); después «Borrar sin candado» quita el resto.': 'Choose a tile and press “Lock” to keep it (on big tiles, the corner lock too); then “Delete unlocked” removes the rest.',
    'Candado': 'Lock', 'Quitar candado': 'Unlock', 'Borrar sin candado': 'Delete unlocked', 'Candado quitado': 'Lock removed', 'Candado puesto: este tile se conserva': 'Locked: this tile is kept',
    'Pone o quita el candado al tile elegido: los tiles con candado se conservan al usar «Borrar sin candado»': 'Locks or unlocks the chosen tile: locked tiles are kept when using “Delete unlocked”',
    'Quitar el candado': 'Remove the lock', 'Poner candado: este tile se conserva al borrar los demás': 'Lock: this tile is kept when deleting the others',
    'Este tile tiene candado: quítaselo para eliminarlo.': 'This tile is locked: unlock it to delete it.',
    'Primero ponle el candado a los tiles que quieres conservar.': 'First lock the tiles you want to keep.',
    'Todos los tiles tienen candado: no hay nada que borrar.': 'Every tile is locked: there is nothing to delete.',
    'Tile eliminado. Ctrl+Z para deshacer.': 'Tile deleted. Ctrl+Z to undo.',
    'Todas': 'All', 'Ninguna': 'None', 'Elige al menos una pieza.': 'Choose at least one piece.',
    'Clic para no añadir esta pieza': 'Click to leave this piece out', 'Clic para añadir esta pieza': 'Click to add this piece',

    // Bandeja grande
    'Tamaño de los tiles en la bandeja': 'Size of the tiles in the tray', 'Ampliar': 'Expand', 'Abre la bandeja en una ventana grande': 'Opens the tray in a big window',
    'Columnas de la hoja': 'Sheet columns', 'Cuántos tiles van por fila en la hoja (tileset) que exportas': 'How many tiles go in each row of the sheet (tileset) you export',
    'Así queda la hoja que se exporta': 'This is how the exported sheet looks', 'Tamaño': 'Size',
    'Abre el tile en el lienzo (también con doble clic o Enter)': 'Opens the tile on the canvas (also with double click or Enter)', 'Eliminar (Supr)': 'Delete (Del)',
    'Flechas: elegir · Enter: editar · Supr: eliminar': 'Arrows: choose · Enter: edit · Del: delete',

    // Atajos
    'Atajos de teclado': 'Keyboard shortcuts', 'lápiz ·': 'pencil ·', 'borrador ·': 'eraser ·', 'relleno ·': 'fill ·',
    'cuentagotas': 'eyedropper', 'línea ·': 'line ·', 'rectángulo ·': 'rectangle ·', 'espejo horizontal / vertical': 'horizontal / vertical mirror',
    'elige color de la paleta ·': 'pick palette color ·', 'transparente': 'transparent',
    'paleta anterior / siguiente ·': 'previous / next palette ·', 'cuadro anterior / siguiente': 'previous / next frame',
    'deshacer ·': 'undo ·', 'rehacer': 'redo', 'zoom ·': 'zoom ·', '+rueda sobre el lienzo': '+wheel over the canvas',
    'Clic derecho en el lienzo: borrar': 'Right click on the canvas: erase', 'en el texto: pintar': 'in the text: paint',
    'Doble clic en un color de la paleta: lo pone en «Cambiar» para reemplazarlo': 'Double click a palette color: puts it in “Replace” to swap it',
    'Entendido': 'Got it',

    // Nombres del proyecto de ejemplo
    'Bosque Oscuro': 'Dark Forest', 'Nieve': 'Snow', 'Cueva de cristal': 'Crystal Cave',
    'Luz musgo': 'Moss light', 'Musgo base': 'Moss base', 'Sombra musgo': 'Moss shadow', 'Losa/Piedra': 'Slab/Stone',
    'Tierra base': 'Dirt base', 'Oscuro/Sombra': 'Dark/Shadow', 'Raíz': 'Root',
    'Nieve luz': 'Snow light', 'Nieve base': 'Snow base', 'Nieve sombra': 'Snow shadow', 'Piedra fría': 'Cold stone',
    'Tierra helada': 'Frozen dirt', 'Oscuro': 'Dark', 'Raíz helada': 'Frozen root',
    'Cristal luz': 'Crystal light', 'Cristal base': 'Crystal base', 'Cristal sombra': 'Crystal shadow',
    'Roca violeta': 'Violet rock', 'Tierra de cueva': 'Cave dirt', 'Abismo': 'Abyss', 'Raíz de cueva': 'Cave root',
    'suelo izquierda': 'ground left', 'suelo centro': 'ground center', 'suelo derecha': 'ground right',
    'pared arriba': 'wall top', 'pared medio': 'wall middle', 'pared abajo': 'wall bottom',
    'variante': 'variant', 'Paleta 1': 'Palette 1', '(copia)': '(copy)',

    // Avisos
    'Nada que deshacer': 'Nothing to undo', 'Nada que rehacer': 'Nothing to redo',
    'Código hex no válido: usa #RRGGBB': 'Invalid hex code: use #RRGGBB',
    'El símbolo debe ser un solo carácter': 'The symbol must be a single character',
    '«.» está reservado para transparente': '“.” is reserved for transparent',
    'No quedan símbolos libres': 'No free symbols left',
    'Paleta «Bosque Oscuro» cargada': '“Dark Forest” palette loaded',
    'Paleta duplicada: cambia sus colores sin tocar el dibujo': 'Palette duplicated: change its colors without touching the drawing',
    'Añadidas: Nieve y Cueva de cristal (pensadas para las letras de Bosque Oscuro)': 'Added: Snow and Crystal Cave (made for the Dark Forest letters)',
    'Esas paletas ya estaban': 'Those palettes were already there',
    'Elige primero un color (no el transparente) en la paleta': 'First pick a color (not transparent) in the palette',
    'Paleta adaptada creada. Cambia entre ambas con [ y ] para compararlas.': 'Adapted palette created. Switch between both with [ and ] to compare them.',
    'Ya tienes todos esos colores': 'You already have all those colors',
    'Escribe un solo símbolo en cada casilla (puede ser «.» para transparente)': 'Type a single symbol in each box (it can be “.” for transparent)',
    'Los dos símbolos son iguales': 'Both symbols are the same',
    'Lienzo limpio. Ctrl+Z para deshacer.': 'Canvas cleared. Ctrl+Z to undo.',
    'Agrega al menos un segundo cuadro con «+ Cuadro»': 'Add at least a second frame with “+ Frame”',
    'Cuadro eliminado. Ctrl+Z para deshacer.': 'Frame deleted. Ctrl+Z to undo.',
    'Solo hay un cuadro: se guardó como tile normal': 'There is only one frame: it was saved as a regular tile',
    'El lienzo cambió de tamaño; genera de nuevo': 'The canvas size changed; generate again',
    'Marca al menos una variante del tamaño actual': 'Select at least one variant of the current size',
    'Tile eliminado. Ctrl+Z para deshacer.': 'Tile deleted. Ctrl+Z to undo.',
    'La bandeja está vacía': 'The tray is empty',
    'La bandeja está vacía: guarda al menos un tile': 'The tray is empty: save at least one tile',
    'Primero elige un tile en la bandeja': 'First pick a tile in the tray',
    'Escena vacía. Ctrl+Z para deshacer.': 'Scene cleared. Ctrl+Z to undo.',
    'Guardado cancelado': 'Save canceled', 'Descarga cancelada': 'Download canceled',
    'Este visor no permite descargas': 'This viewer does not allow downloads',
    'No se pudo copiar; selecciónalo y copia con Ctrl+C': 'Could not copy; select it and copy with Ctrl+C',
    'No pude leer ese archivo: ¿es un proyecto de Text to Tile?': 'Could not read that file: is it a Text to Tile project?',
    'Proyecto cargado': 'Project loaded', 'Ese JSON no es un proyecto válido': 'That JSON is not a valid project',
    'En vivo: el texto y el lienzo se actualizan solos': 'Live: text and canvas update automatically',
    'Proyecto de ejemplo cargado. Ctrl+Z vuelve a lo que tenías.': 'Sample project loaded. Ctrl+Z brings back what you had.',
    'Proyecto nuevo. Ctrl+Z vuelve a lo que tenías.': 'New project. Ctrl+Z brings back what you had.',
    'Proyecto en blanco de 16×16. Pinta en el lienzo o escribe un mapa de letras aquí.': 'Blank 16×16 project. Paint on the canvas or type a letter map here.',
    'Proyecto de ejemplo: la pieza «suelo centro» de 16×16. Cambia letras y pulsa «Pintar en el lienzo», o pinta encima. Las 6 piezas están en la bandeja.': 'Sample project: the 16×16 “ground center” piece. Change letters and press “Paint on canvas”, or paint over it. All 6 pieces are in the tray.',
    'La superficie y el relleno deben medir lo mismo': 'The surface and the fill must be the same size',
    'No encontré una tapa clara; ajústala a mano': 'No clear cap found; set it by hand',
    'Ctrl': 'Ctrl', 'Enter': 'Enter',

    // Paquete Flame/Tiled (LEEME y código)
    'Dónde va cada archivo en tu proyecto Flutter con Flame:': 'Where each file goes in your Flutter project with Flame:',
    'Agrega flame_tiled con: flutter pub add flame_tiled': 'Add flame_tiled with: flutter pub add flame_tiled',
    '(pub elige una versión compatible con tu Flame y tu Flutter; si pub get falla, revisa que flame y flame_tiled sean de la misma generación).': '(pub picks a version compatible with your Flame and Flutter; if pub get fails, check that flame and flame_tiled are from the same generation).',
    'Los números del mapa son el índice del tile en la bandeja + 1 (0 = vacío).': 'Map numbers are the tile index in the tray + 1 (0 = empty).',
    '// pubspec.yaml (sección flutter):': '// pubspec.yaml (flutter section):',
    '// Busca el mapa en assets/tiles/ y el tileset PNG en assets/images/': '// Looks for the map in assets/tiles/ and the tileset PNG in assets/images/',
    'ejemplo_flame.dart -> código de ejemplo para cargar el mapa': 'ejemplo_flame.dart -> sample code to load the map'
  };

  // --------------------------------------------- textos con números o nombres
  // «⟨⟩» marca lo que cambia; en inglés se escribe $1, $2… en el mismo orden.
  const PATTERNS = [
    ['Borrar sin candado (⟨⟩)', 'Delete unlocked ($1)'],
    ['⟨⟩ de ⟨⟩ piezas elegidas', '$1 of $2 pieces chosen'], ['⟨⟩ con candado', '$1 locked'],
    ['¿Borrar ⟨⟩ tiles sin candado? Se conservan ⟨⟩. Puedes deshacerlo con Ctrl+Z.', 'Delete $1 unlocked tiles? $2 are kept. You can undo it with Ctrl+Z.'],
    ['⟨⟩ tiles borrados · Ctrl+Z para deshacer', '$1 tiles deleted · Ctrl+Z to undo'],
    ['Ya tienes la última versión (⟨⟩).', 'You already have the latest version ($1).'],
    ['Hay una versión nueva: ⟨⟩ (tienes la ⟨⟩).', 'There is a new version: $1 (you have $2).'],
    ['Descargando… ⟨⟩%', 'Downloading… $1%'],
    ['Selección de ⟨⟩×⟨⟩', 'Selection of $1×$2'], ['Recortado: ⟨⟩×⟨⟩', 'Cut: $1×$2'], ['Copiado: ⟨⟩×⟨⟩', 'Copied: $1×$2'],
    ['Imagen de ⟨⟩×⟨⟩ px · demasiado grande para un tile (máximo ⟨⟩×⟨⟩): usa «Cortar en tiles»', '$1×$2 px image · too big for one tile (maximum $3×$4): use “Cut into tiles”'],
    ['Imagen de ⟨⟩×⟨⟩ px · quedará como un tile de ⟨⟩×⟨⟩', '$1×$2 px image · it will become a $3×$4 tile'],
    ['Imagen de ⟨⟩×⟨⟩ px · ⟨⟩ × ⟨⟩ tiles de ⟨⟩×⟨⟩ · los bordes que sobran se ignoran', '$1×$2 px image · $3 × $4 tiles of $5×$6 · leftover edges are ignored'],
    ['Imagen de ⟨⟩×⟨⟩ px · ⟨⟩ × ⟨⟩ tiles de ⟨⟩×⟨⟩', '$1×$2 px image · $3 × $4 tiles of $5×$6'],
    ['Imagen importada como tile de ⟨⟩×⟨⟩ con ⟨⟩ colores', 'Image imported as a $1×$2 tile with $3 colors'],
    ['⟨⟩ tiles importados a la bandeja', '$1 tiles imported to the tray'],
    ['⟨⟩ vacíos', '$1 empty'], ['⟨⟩ repetidos', '$1 repeated'],
    ['«⟨⟩» guardado (⟨⟩×⟨⟩): haz clic en la escena para pegarlo', '“$1” saved ($2×$3): click on the scene to paste it'],
    ['Nivel generado con el terreno «⟨⟩» · «Generar nivel» otra vez para otro', 'Level generated with the “$1” terrain · “Generate level” again for another'],
    ['Sello: ⟨⟩ (⟨⟩×⟨⟩)', 'Stamp: $1 ($2×$3)'], ['Sello ⟨⟩', 'Stamp $1'],
    ['Tile «⟨⟩» creado · «Otra» para otra versión', 'Tile “$1” created · “Another” for another version'],
    ['Pack «⟨⟩»: ⟨⟩ tiles añadidos a la bandeja', '“$1” pack: $2 tiles added to the tray'],
    ['Sombreado: ⟨⟩ píxeles con luz o sombra', 'Shading: $1 pixels with light or shadow'],
    ['Contorno con «⟨⟩»: ⟨⟩ píxeles', 'Outline with “$1”: $2 pixels'],
    ['⟨⟩ píxeles sueltos limpiados', '$1 stray pixels cleaned up'],
    ['Letras sin color en la paleta: ⟨⟩. Añádelas en la columna izquierda.', 'Letters with no color in the palette: $1. Add them in the left column.'],
    ['Los bordes izquierdo y derecho son muy distintos (⟨⟩ de ⟨⟩ píxeles): al repetirlo en horizontal se notará el corte. Prueba «½ Centro».', 'The left and right edges are very different ($1 of $2 pixels): the seam will show when it repeats horizontally. Try “½ Center”.'],
    ['Los bordes de arriba y abajo son muy distintos (⟨⟩ de ⟨⟩ píxeles): al repetirlo en vertical se notará el corte.', 'The top and bottom edges are very different ($1 of $2 pixels): the seam will show when it repeats vertically.'],
    ['Hay ⟨⟩ píxeles sueltos (sin vecinos del mismo color): el tile puede verse con ruido.', 'There are $1 stray pixels (no neighbors of the same color): the tile may look noisy.'],
    ['«⟨⟩» y «⟨⟩» casi no se distinguen (⟨⟩ y ⟨⟩). Podrías usar solo uno.', '“$1” and “$2” are nearly identical ($3 and $4). You could use just one.'],
    ['Usa ⟨⟩ colores: en pixel art suele verse mejor con menos.', 'It uses $1 colors: pixel art usually looks better with fewer.'],
    ['La bandeja usa tiles de ⟨⟩×⟨⟩; el actual mide ⟨⟩×⟨⟩.', 'The tray uses $1×$2 tiles; the current one is $3×$4.'],
    ['⟨⟩ luz', '$1 light'], ['⟨⟩ sombra', '$1 shadow'],
    ['Tamaño del tile: ⟨⟩×⟨⟩ · ⟨⟩ colores en tu paleta', 'Tile size: $1×$2 · $3 colors in your palette'],
    ['⟨⟩ copiado al portapapeles', '$1 copied to the clipboard'],
    ['La bandeja usa tiles de ⟨⟩×⟨⟩ y lo pegado mide ⟨⟩×⟨⟩.', 'The tray uses $1×$2 tiles and what you pasted is $3×$4.'],
    ['Columna ⟨⟩, Fila ⟨⟩ · «⟨⟩» ⟨⟩', 'Column $1, Row $2 · “$3” $4'],
    ['Reservado · ⟨⟩ px', 'Reserved · $1 px'],
    ['Pintado: ⟨⟩ columnas × ⟨⟩ filas.', 'Painted: $1 columns × $2 rows.'],
    ['El mapa mide ⟨⟩×⟨⟩; el máximo es ⟨⟩×⟨⟩.', 'The map is $1×$2; the maximum is $3×$4.'],
    ['El texto mide ⟨⟩×⟨⟩ y el tile ⟨⟩×⟨⟩: se recortó o completó con «.».', 'The text is $1×$2 and the tile $3×$4: it was cropped or filled with “.”.'],
    ['Símbolos sin color: ⟨⟩ (revisa el aviso bajo el lienzo).', 'Symbols without a color: $1 (see the notice below the canvas).'],
    ['Hay ⟨⟩ que no está⟨⟩ en la paleta (marcados en rojo; se exportan como transparentes):', 'There $1 not in the palette (marked in red; exported as transparent):'],
    ['un símbolo', 'is a symbol'],
    ['+ Añadir «⟨⟩» (⟨⟩ px)', '+ Add “$1” ($2 px)'],
    ['«⟨⟩» → transparente', '“$1” → transparent'],
    ['«⟨⟩» ya está en uso', '“$1” is already in use'],
    ['«⟨⟩» ya existe en otra paleta', '“$1” already exists in another palette'],
    ['Símbolo «⟨⟩» → «⟨⟩» (también en el lienzo y la bandeja)', 'Symbol “$1” → “$2” (also on the canvas and in the tray)'],
    ['«⟨⟩» eliminado de todas las paletas; ⟨⟩ píxeles quedaron transparentes. Ctrl+Z para deshacer.', '“$1” removed from every palette; $2 pixels became transparent. Ctrl+Z to undo.'],
    ['«⟨⟩» eliminado de todas las paletas.', '“$1” removed from every palette.'],
    ['«⟨⟩» ahora es ⟨⟩', '“$1” is now $2'],
    ['Paleta «⟨⟩» eliminada. Ctrl+Z para deshacer.', 'Palette “$1” deleted. Ctrl+Z to undo.'],
    ['Paleta: ⟨⟩', 'Palette: $1'],
    ['⟨⟩ · ⟨⟩ colores', '$1 · $2 colors'],
    ['⟨⟩ colores añadidos como símbolos nuevos', '$1 colors added as new symbols'],
    ['⟨⟩ «⟨⟩» encontrados · «⟨⟩» no está en la paleta (quedará en rojo)', '$1 “$2” found · “$3” is not in the palette (it will show in red)'],
    ['⟨⟩ «⟨⟩» encontrados → «⟨⟩» (transparente)', '$1 “$2” found → “$3” (transparent)'],
    ['⟨⟩ «⟨⟩» encontrados → «⟨⟩» (⟨⟩)', '$1 “$2” found → “$3” ($4)'],
    ['⟨⟩ «⟨⟩» encontrados → «⟨⟩»', '$1 “$2” found → “$3”'],
    ['⟨⟩ «⟨⟩» encontrados', '$1 “$2” found'],
    ['⟨⟩ píxel cambiado: «⟨⟩» ⟨⟩ «⟨⟩». Ctrl+Z para deshacer.', '$1 pixel changed: “$2” $3 “$4”. Ctrl+Z to undo.'],
    ['⟨⟩ píxeles cambiados: «⟨⟩» ⟨⟩ «⟨⟩». Ctrl+Z para deshacer.', '$1 pixels changed: “$2” $3 “$4”. Ctrl+Z to undo.'],
    ['No había ningún «⟨⟩» ni «⟨⟩» ahí.', 'There was no “$1” or “$2” there.'],
    ['No había ningún «⟨⟩» ahí.', 'There was no “$1” there.'],
    ['Editando tile ⟨⟩. Usa «Reemplazar» para guardar los cambios en la bandeja.', 'Editing tile $1. Use “Replace” to save the changes to the tray.'],
    ['Guardado como tile ⟨⟩', 'Saved as tile $1'],
    ['Tile ⟨⟩ reemplazado', 'Tile $1 replaced'],
    ['Tile ⟨⟩ (doble clic para editar)', 'Tile $1 (double click to edit)'],
    ['Tile ⟨⟩ de la bandeja', 'Tray tile $1'],
    ['La bandeja usa tiles de ⟨⟩×⟨⟩; el actual mide ⟨⟩×⟨⟩.', 'The tray uses $1×$2 tiles; the current one is $3×$4.'],
    ['La bandeja usa tiles de ⟨⟩×⟨⟩.', 'The tray uses $1×$2 tiles.'],
    ['Todos los tiles de la bandeja deben medir ⟨⟩×⟨⟩; el actual mide ⟨⟩×⟨⟩.', 'Every tile in the tray must be $1×$2; the current one is $3×$4.'],
    ['⟨⟩ tile de ⟨⟩×⟨⟩ · hoja ⟨⟩ col × ⟨⟩ fila = ⟨⟩×⟨⟩ px', '$1 tile of $2×$3 · sheet $4 col × $5 row = $6×$7 px'],
    ['⟨⟩ tiles de ⟨⟩×⟨⟩ · hoja ⟨⟩ col × ⟨⟩ fila = ⟨⟩×⟨⟩ px', '$1 tiles of $2×$3 · sheet $4 col × $5 row = $6×$7 px'],
    ['⟨⟩ tiles de ⟨⟩×⟨⟩ · hoja ⟨⟩ col × ⟨⟩ filas = ⟨⟩×⟨⟩ px', '$1 tiles of $2×$3 · sheet $4 col × $5 rows = $6×$7 px'],
    ['⟨⟩ variante en la bandeja', '$1 variant in the tray'],
    ['⟨⟩ variantes en la bandeja', '$1 variants in the tray'],
    ['⟨⟩ cuadro añadido: pulsa «▶ Reproducir» para verlos', '$1 frame added: press “▶ Play” to see them'],
    ['⟨⟩ cuadros añadidos: pulsa «▶ Reproducir» para verlos', '$1 frames added: press “▶ Play” to see them'],
    ['⟨⟩ cuadro · editando el ⟨⟩', '$1 frame · editing #$2'],
    ['⟨⟩ cuadros · editando el ⟨⟩', '$1 frames · editing #$2'],
    ['Animación de ⟨⟩ cuadros guardada desde el tile ⟨⟩. Colócala en la escena para verla moverse.', 'Animation of $1 frames saved from tile $2. Place it in the scene to see it move.'],
    ['Colocando: tile ⟨⟩', 'Placing: tile $1'],
    ['Pincel: ⟨⟩ (autotile ⟨⟩)', 'Brush: $1 (autotile $2)'],
    ['Tile: ⟨⟩×⟨⟩ px · escalado: ⟨⟩×⟨⟩ px · Tileset: ⟨⟩×⟨⟩ px (escalado ⟨⟩×⟨⟩)', 'Tile: $1×$2 px · scaled: $3×$4 px · Tileset: $5×$6 px (scaled $7×$8)'],
    ['Tile: ⟨⟩×⟨⟩ px · escalado: ⟨⟩×⟨⟩ px', 'Tile: $1×$2 px · scaled: $3×$4 px'],
    ['Guardado en ⟨⟩', 'Saved to $1'],
    ['Guardado: ⟨⟩', 'Saved: $1'],
    ['Descargando ⟨⟩', 'Downloading $1'],
    ['No se pudo guardar: ⟨⟩', 'Could not save: $1'],
    ['No se pudo guardar (⟨⟩)', 'Could not save ($1)'],
    ['No se pudo abrir: ⟨⟩', 'Could not open: $1'],
    ['No se pudo abrir ⟨⟩', 'Could not open $1'],
    ['⟨⟩ copiado al portapapeles', '$1 copied to the clipboard'],
    ['Proyecto «⟨⟩» cargado', 'Project “$1” loaded'],
    ['⟨⟩ de otro tamaño quedaron fuera', '$1 of another size were left out'],
    ['⟨⟩ tiles añadidos a la bandeja', '$1 tiles added to the tray'],
    ['Detecté ⟨⟩ filas de tapa arriba', 'Detected $1 cap rows at the top'],
    ['Detecté ⟨⟩ filas de pasto arriba', 'Detected $1 grass rows at the top'],
    ['Pincel de terreno: ⟨⟩', 'Terrain brush: $1'],
    ['Tile ⟨⟩ · ⟨⟩', 'Tile $1 · $2'],
    ['Relleno y superficie son el mismo tile: quité ⟨⟩ filas de tapa del relleno (puedes cambiarlo)', 'Fill and surface are the same tile: I removed $1 cap rows from the fill (you can change it)'],
    ['⟨⟩ piezas de ⟨⟩×⟨⟩', '$1 pieces of $2×$3'],
    ['⟨⟩ piezas en la bandeja. En la Vista de escena ya puedes pintar con «⟨⟩».', '$1 pieces in the tray. In the Scene view you can now paint with “$2”.'],
    ['Paquete de Text to Tile: ⟨⟩', 'Text to Tile package: $1'],
    ['Tiles de ⟨⟩x⟨⟩ px, ⟨⟩ tiles en ⟨⟩ columnas. Paleta principal: ⟨⟩.', '$1x$2 px tiles, $3 tiles in $4 columns. Main palette: $5.'],
    ['⟨⟩ -> assets/tiles/ (el mapa de la Vista de escena; capa "Suelo")', '$1 -> assets/tiles/ (the Scene view map; layer "Suelo")'],
    ['⟨⟩.tsx -> assets/tiles/ (el tileset suelto, para reutilizarlo en el editor Tiled)', '$1.tsx -> assets/tiles/ (the standalone tileset, to reuse it in the Tiled editor)'],
    ['Para abrir el .tmx en el editor Tiled, deja una copia de ⟨⟩ en la misma carpeta que el .tmx.', 'To open the .tmx in the Tiled editor, keep a copy of $1 in the same folder as the .tmx.'],
    ['Incluye ⟨⟩ tile animado (etiqueta <animation> de Tiled). flame_tiled los reproduce solo, sin código extra.', 'Includes $1 animated tile (Tiled <animation> tag). flame_tiled plays it on its own, no extra code.'],
    ['Incluye ⟨⟩ tiles animados (etiqueta <animation> de Tiled). flame_tiled los reproduce solo, sin código extra.', 'Includes $1 animated tiles (Tiled <animation> tag). flame_tiled plays them on its own, no extra code.'],
    ['La carpeta "paletas" trae el mismo tileset en cada paleta. Para cambiar de bioma, reemplaza ⟨⟩ por una de ellas (con el mismo nombre) o carga otra imagen en tu código.', 'The "palettes" folder has the same tileset in each palette. To switch biome, replace $1 with one of them (keeping the same name) or load another image in your code.'],
    ['Eliminar ⟨⟩', 'Delete $1'],
    ['Color de ⟨⟩', 'Color of $1'],
    // Genéricos al final, para que no ganen a los más específicos
    ['⟨⟩ · ⟨⟩', '$1 · $2'],
    ['⟨⟩ px', '$1 px'],
    ['Paleta ⟨⟩', 'Palette $1'],
    ['⟨⟩ (copia)', '$1 (copy)'],
    ['Cuadro ⟨⟩', 'Frame $1'],
    ['Pieza ⟨⟩', 'Piece $1'],
    ['⟨⟩ símbolos', 'are $1 symbols'],
  ];

  // ------------------------------------------------------------------ motor
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RX = PATTERNS.map(([es, en]) => [new RegExp('^' + es.split('⟨⟩').map(esc).join('([\\s\\S]*?)') + '$'), en]);

  function tr(s) {
    if (lang !== 'en' || typeof s !== 'string' || !s) return s;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core = m[2].replace(/\s+/g, ' ');
    if (!core) return s;
    let r = EN[core];
    if (r === undefined) {
      for (const [re, en] of RX) {
        const mm = core.match(re);
        if (mm) { r = en.replace(/\$(\d)/g, (_, i) => tr(mm[+i] || '')); break; }
      }
    }
    return r === undefined ? s : m[1] + r + m[3];
  }

  const ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/;
  function trNode(n) {
    if (n.nodeType === 3) {
      if (n.parentNode && SKIP.test(n.parentNode.nodeName)) return;
      const v = n.nodeValue, t = tr(v);
      if (t !== v) n.nodeValue = t;
    } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE)$/.test(n.nodeName)) {
      for (const a of ATTRS) {
        const v = n.getAttribute(a);
        if (v) { const t = tr(v); if (t !== v) n.setAttribute(a, t); }
      }
      // en campos de texto se traducen solo sus etiquetas, nunca lo que escribe la persona
      if (!SKIP.test(n.nodeName)) n.childNodes.forEach(trNode);
    }
  }

  function start() {
    document.documentElement.lang = lang;
    const sel = document.getElementById('selLang');
    if (sel) {
      sel.value = lang;
      sel.addEventListener('change', () => {
        try { localStorage.setItem(KEY, sel.value); } catch (e) { /* sin almacenamiento */ }
        location.reload();
      });
    }
    if (lang !== 'en') return;
    trNode(document.body);
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'childList') m.addedNodes.forEach(trNode);
        else if (m.type === 'characterData') trNode(m.target);
        else if (m.type === 'attributes') {
          const v = m.target.getAttribute(m.attributeName);
          const t = tr(v);
          if (v && t !== v) m.target.setAttribute(m.attributeName, t);
        }
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  window.T = tr;
  window.I18N = { lang, t: tr };
  start();
})();
