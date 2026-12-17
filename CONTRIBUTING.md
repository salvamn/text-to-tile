# Cómo contribuir a Text to Tile

[English](CONTRIBUTING.en.md) · **Español**

¡Gracias por querer mejorar Text to Tile! Esta guía explica cómo proponer cambios.

## Antes de empezar

- Text to Tile usa la [Licencia de Código Disponible de Cleridor](LICENSE). Puedes hacer un fork y modificar el código para proponer mejoras, pero no publicar ni distribuir tu propia versión.
- **Al enviar un pull request aceptas el punto 3 de la licencia:** concedes a Cleridor permiso para usar y distribuir tu contribución como parte de Text to Tile. Conservas los derechos de autor sobre tu aporte.
- Para cambios grandes, abre primero un *issue* para conversar la idea.

## Cómo proponer un cambio

1. Haz un fork del repositorio y crea una rama con un nombre descriptivo, por ejemplo `mejora/sombreado-automatico`.
2. Haz tus cambios y pruébalos con `npm run dev`. Para cambios solo de interfaz, también sirve abrir `src/index.html` en un navegador.
3. Revisa que la app abra sin errores en la consola y que lo existente siga funcionando: pintar, mapa de texto, bandeja, escena y exportar. Pruébala en los dos idiomas.
4. Abre un pull request explicando **qué** cambia y **por qué**. Si es visual, agrega una captura.

Los workflows de GitHub Actions solo se ejecutan a mano; quien mantiene el repo compilará el instalador cuando revise tu pull request.

## Estilo del código

- **Interfaz (`src/`):** HTML, CSS y JavaScript sin frameworks ni compilación. Mantén ese enfoque: abre directo en el navegador y no necesita `npm run build` para probarse.
- **Textos de la interfaz en español,** con un lenguaje simple: la herramienta está pensada para personas que no saben de diseño. Agrega la versión en inglés de cada texto nuevo en `src/i18n.js`.
- **Rust (`src-tauri/`):** formatea con `cargo fmt` y revisa con `cargo clippy`.
- No agregues dependencias nuevas sin conversarlo antes.
- Si agregas un recurso de terceros (fuente, paleta, ícono), confirma que su licencia lo permite y anótalo en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) y [THIRD_PARTY_NOTICES.en.md](THIRD_PARTY_NOTICES.en.md).

## Reportar errores

Abre un *issue* con:

- tu sistema operativo y la versión de Text to Tile (menú **Acerca de**);
- los pasos para reproducir el error;
- qué esperabas que pasara y qué pasó;
- si puedes, el proyecto `.json` que causa el problema.

## Contacto

contacto@cleridor.cl · [cleridor.cl](https://cleridor.cl)
