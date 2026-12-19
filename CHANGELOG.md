# Cambios

[English](CHANGELOG.en.md) · **Español**

Todas las versiones de Text to Tile. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones siguen [Versionado Semántico](https://semver.org/lang/es/).

## [Sin publicar]

### Agregado

- **Grupos de variantes:** los tiles con el mismo nombre de grupo son versiones de una misma pieza (etiqueta azul en la miniatura). Las variantes agregadas desde «Variantes» quedan en el grupo del tile de origen. El grupo se guarda en el `.json` (campo `group`).
- **Mezclar variantes** en la escena: al pintar, y en las piezas del terreno, cada celda elige al azar una versión del grupo (siempre la misma para esa celda). **Otra mezcla** vuelve a sortear.
- **Revisar costuras** (en la bandeja): prueba cada tile contra sí mismo en tira y apilado, y cada variante contra las otras de su grupo. **Marcar costuras** dibuja en rojo, en la escena, los bordes entre vecinos que no empalman.
- **Regla de Y** dentro de «Revisar costuras»: mide a qué altura termina el material de arriba (el pasto) y empieza el de abajo, y dónde empieza la silueta, a cada lado de cada unión. Avisa cuando no coinciden en un tile que se repite, entre variantes de un grupo y entre las piezas de arriba de un set de terreno (esquina, borde, centro). En la escena, esas uniones se marcan en naranjo.

### Cambiado

- **Pedir a una IA** arma un pedido más estricto: reglas obligatorias numeradas (tamaño exacto, un carácter por píxel, solo los símbolos de la paleta, cantidad exacta de tiles, solo el bloque de código), un ejemplo de 3 × 3 con el formato exacto y una lista para que la IA revise su respuesta antes de enviarla. En inglés, las filas usan «Row».

## [0.3.1] — 2026-12-19

### Agregado

- **Capas dentro del tile:** separa la forma, la luz y los detalles; pintas en la capa activa sin tocar las otras, puedes ocultarlas, ordenarlas, duplicarlas y unirlas. Lo que se exporta y va a la bandeja es la mezcla de todas. Se guardan en el proyecto.
- **Imagen de referencia** semitransparente debajo (o encima) del lienzo, con opacidad. No se exporta.
- **Vista «En el juego»:** el tile repetido a tamaño real (1× a 4×) sobre un fondo de color.
- **Pinceles de forma** (tecla K): hoja, brizna, mata, piedra, flor y grieta con los tonos del material activo, al derecho o al revés, y **Selección como pincel** para guardar los tuyos.
- **Tramado** (tecla D): pinta en patrón de tablero para mezclar dos colores.
- **Contorno selectivo:** cada borde toma el tono más oscuro del material que toca.
- **Contador de colores** del tile y aviso de **sombreado de almohada** (también en «Revisar»).
- **Cortar en tiles:** corta un dibujo grande (árbol, casa) en tiles de 8, 16 o 32 para la bandeja y crea un sello para la escena.
- **Hoja de cuadros:** exporta los cuadros de animación en una fila, con un `.json` del tamaño de cada cuadro.
- **Recetas de objetos** con fondo transparente: roca, arbusto, cofre y caja.
- **Pedir a una IA:** objetos o decoraciones y personajes con cuadros de animación.
- En la ventana «Nuevo proyecto», si Documentos está bloqueado, un aviso y el botón **prueba Documentos de nuevo**.

### Corregido

- La app recuerda que Documentos estaba bloqueado y ya no intenta escribir ahí en cada inicio, así que Windows Defender no vuelve a avisar.
- **Guardar proyectos en Windows:** si no se puede escribir en Documentos › Text to Tile (por ejemplo, con el «Acceso controlado a carpetas» de Windows Defender o con Documentos en OneDrive), los proyectos se guardan en la carpeta de datos de la app y se siguen listando todos juntos. El aviso de error ya no se repite a cada rato.
- Lo que no se alcanzó a guardar se recupera al volver a abrir la app, como proyecto («Mi proyecto» si nunca se había guardado ninguno).

## [0.3.0] — 2026-12-19

### Agregado

- **Proyectos:** pantalla de inicio con tus proyectos (miniatura, tamaño del tile, cantidad de tiles y última edición), ordenados por el último que editaste. **Nuevo proyecto** pide nombre, tamaño del tile y paleta (Bosque Oscuro, PICO-8, la de un archivo `.json` o vacía). Cada proyecto se guarda solo; en la app instalada, en Documentos › Text to Tile. El menú **⋯** abre, renombra, duplica, exporta o borra. El nombre del proyecto y si está guardado se ven arriba, y **Proyectos** vuelve a la lista.
- **Solo probar:** una mesa libre que no se guarda en tus proyectos, con **Guardar como proyecto**. **Ejemplo** ahora se abre aquí, sin tocar tus proyectos.
- **Luz y materiales:** vista **Color | Luz** (tecla V) que muestra el tile en grises según lo claro real de cada color. **Materiales** que agrupan colores de su luz a su sombra, propuestos solos desde la paleta y editables (nombre, **+** agrega el color activo, Alt+clic lo quita). En la vista Luz, **niveles de luz** 1–5 para pintar. Herramientas **Aclarar** (U) y **Oscurecer** (J), que mueven el píxel un paso dentro de su material, y **Cambiar material** en el tile o también en la bandeja. Los materiales se guardan en el proyecto (`materials` en el JSON).
- **Elipse** (tecla O), llena o solo borde, y **Continuo en los bordes** (tecla W): lo que se dibuja más allá de un borde aparece en el opuesto; el marco del lienzo se ve amarillo.
- Manual en PDF: capítulos nuevos **«Tus proyectos»** y **«Luz y materiales»**, herramientas y atajos nuevos, y capturas actualizadas.
- Al actualizar, lo que tenías en la mesa de trabajo pasa a ser el proyecto «Mi proyecto». **Abrir** un `.json` lo agrega como proyecto nuevo.
- Bandeja más cómoda: miniaturas de tamaño **S, M o L** que usan el espacio disponible, **Ampliar** para verla en una ventana grande (con flechas, Enter y Supr), y un dibujito de la hoja que se exporta junto a «Columnas de la hoja».
- Bandeja: **Candado** para marcar los tiles que te sirven y **Borrar sin candado** para quitar el resto de una vez. Un tile con candado no se borra por error.
- Terreno: eliges qué piezas añadir (clic para quitarlas). Si a un set le falta una pieza, el pincel usa la más parecida.
- Escena: casilla **Números** que muestra en cada celda el número del tile en la bandeja (amarillo: capa de frente).
- **Pantalla de carga** en la app de escritorio: un tile se escribe con letras y se convierte en píxeles mientras la app carga, sin el destello blanco del inicio.
- **Manual en PDF para principiantes** (español e inglés) en `docs/manual/`: tutorial paso a paso, capturas, recuadros que explican cada palabra técnica y glosario. Viene dentro del instalador y se abre con el botón **Manual (PDF)**.
- Barras de desplazamiento delgadas y redondeadas, con los colores de la app.
- Íconos profesionales de línea ([Lucide](https://lucide.dev)) en toda la interfaz, en vez de emojis y símbolos. En ventanas angostas, los botones menos usados de la cabecera quedan solo con su ícono.
- **Actualizaciones automáticas** (se activan al configurar la clave de firma): aviso de versión nueva y **Acerca de → Buscar actualizaciones**.
- Workflow manual **«Publicar web»** para la versión web en GitHub Pages.
- Herramienta **Seleccionar** con copiar, cortar, pegar y borrar zonas (también entre tiles).
- Texto y lienzo enlazados: la letra bajo el ratón se resalta en el texto y el cursor del texto marca su píxel.
- Tablet: zoom y desplazamiento con dos dedos, y botones más grandes en pantallas táctiles.
- **Paquete Godot 4 / LDtk**: tileset PNG + `TileSet` `.tres` para `TileMapLayer` + pasos para LDtk.
- **Importar imagen PNG** como tile o cortada en tiles para la bandeja, con colores exactos o ajustada a tu paleta (también arrastrando la imagen).
- Escena: **capa de frente** para decorar (segunda capa en el `.tmx`), **sellos** para guardar y repetir zonas, y **Generar nivel** de plataformas con tu set de terreno o los tiles de la bandeja.
- Panel **Generar y revisar**: recetas de tiles que se repiten sin cortes (suelo con pasto, pasto, tierra, piedra, ladrillo, agua, arena, madera, nieve, lava), 6 biomas de colores, **Pack de bioma** para la bandeja, **Sombrear**, **Contorno** y **Revisar** con limpieza de píxeles sueltos.
- **Pedir a una IA**: arma el pedido para ChatGPT, Claude o Gemini con tu tamaño y tu paleta (un tile, set de terreno de 9 piezas, variantes o animación), en JSON o en mapas de texto.
- Pegar texto con varios tiles: cada `// nombre` es un tile nuevo en la bandeja, y las líneas `L = #hex (nombre)` agregan la paleta.
- El clic derecho ya no abre el menú del navegador (Recargar, Inspeccionar…), salvo en los cuadros de texto, donde sirve para copiar y pegar.
- Botones **Abrir** y **Pegar JSON** en la barra de arriba. Pegar JSON carga un proyecto (o un mapa de texto) al instante, acepta el bloque ```json de una IA, filas con espacios y deduce el tamaño del tile.
- Pegar ahora **suma los tiles a la bandeja** sin borrar los anteriores, con sus colores (si una letra choca con otro color, recibe una letra libre). «Reemplazar proyecto» abre lo pegado como proyecto nuevo.
- <kbd>Ctrl</kbd>+<kbd>V</kbd> fuera de los cuadros de texto suma a la bandeja los tiles del JSON copiado; <kbd>Ctrl</kbd>+<kbd>O</kbd> abre un proyecto.
- El setup y el desinstalador usan el ícono de Text to Tile, y el instalador muestra el logo de Cleridor en el encabezado y en las pantallas de bienvenida y final (también en el MSI).

### Corregido

- Tras **Deshacer**, un tile nuevo podía recibir el mismo número interno que otro, y la escena mostraba un tile distinto al elegido. Ahora los números se reparan solos, también en proyectos ya guardados.

## [0.2.0] — 2026-12-17

### Agregado

- Pestaña **Terreno**: crea un set de 16 piezas (bloque 3×3, pilar, plataforma y bloque suelto) a partir de un tile de suelo con pasto, con prueba de nivel antes de añadirlo.
- **Pincel de terreno** en la Vista de escena: cada celda elige sola su pieza según sus vecinas.

### Cambiado

- Los workflows de GitHub Actions («Compilar» y «Publicar versión») solo se ejecutan a mano.

### Corregido

- La ventana se adapta a tamaños pequeños: columnas laterales que se achican, lienzo y texto lado a lado solo cuando hay espacio, y zoom automático que encaja el lienzo al cambiar el tamaño (se desactiva al cambiar el zoom a mano; «Ajustar» lo vuelve a activar).
- Al arrastrar rápido en la Vista de escena se saltaban celdas.

## [0.1.0] — 2026-12-17

Primera versión de escritorio.

### Agregado

- App de escritorio para Windows, macOS y Linux hecha con Tauri 2, con diálogos nativos para guardar y abrir.
- Interfaz en español (original) e inglés, con selector de idioma.
- Mapa de texto y lienzo sincronizados en vivo; lector tolerante con prefijos «Fila N:», «Row N:», comentarios `//` y filas entre comillas.
- Paletas con letras, varias paletas por proyecto (Bosque Oscuro, Nieve, Cueva de cristal) y paletas conocidas (PICO-8, Sweetie 16, Endesga 32).
- Herramientas: lápiz, borrador, relleno, cuentagotas, línea, rectángulo, espejo, desplazar con vuelta, «½ Centro» y voltear.
- Vista previa en mosaico 3×3 y 1×3.
- Bandeja de tileset, vista de escena, cuadros de animación con papel cebolla, variantes al azar y buscar y reemplazar letras.
- Exportación a PNG (real y escalado), tileset PNG sin márgenes, paquete Flame/Tiled (`.tmx`, `.tsx`, PNG) y proyecto `.json`.
- Proyecto de ejemplo con 6 piezas de suelo de bosque y guía de primeros pasos.
- Marca de Cleridor, diálogo «Acerca de» y fuentes incluidas para funcionar sin internet.

[0.3.1]: https://github.com/salvamn/text-to-tile/releases/tag/v0.3.1
[0.3.0]: https://github.com/salvamn/text-to-tile/releases/tag/v0.3.0
[0.2.0]: https://github.com/salvamn/text-to-tile/releases/tag/v0.2.0
[0.1.0]: https://github.com/salvamn/text-to-tile/releases/tag/v0.1.0
