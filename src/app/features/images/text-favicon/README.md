# Letter / Emoji Favicon (`text-favicon`)

Genera favicons instantáneos a partir de una letra, iniciales o emoji y los exporta en `.ico` binario multitamaño (`16/32/48`), `PNG` (`512px`), `SVG` o etiqueta `<link>` inline.

## Funcionalidad real

- **3 formas:** Redondeado, Círculo y Cuadrado con colores de fondo/texto y escala tipográfica ajustables.
- **4 formatos de salida:** `.ico` binario real, PNG `512×512`, SVG vectorial y `<link rel="icon" href="data:image/svg+xml,...">` listo para pegar en HTML.

## Estructura del Vertical Slice

- `text-favicon.definition.ts` — Registro y carga diferida.
- `text-favicon.logic.ts` — `buildTextFaviconSvg`, `renderTextFaviconPng` y `renderTextFaviconIco`.
- `text-favicon.component.ts` / `.html` / `.scss` — Vista previa grande + pestaña de navegador simulada.
- `text-favicon.spec.ts` — Pruebas de geometría `rx` por forma.

## Limitaciones reales

- El renderizado de emojis en PNG/ICO depende de la fuente de emojis instalada en el sistema operativo.
