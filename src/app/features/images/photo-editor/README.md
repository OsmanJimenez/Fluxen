# Photo Editor (`photo-editor`)

Editor fotográfico no destructivo en tiempo real con ajustes de brillo, contraste, saturación, tono, sepia, desenfoque, rotación y volteo, exportando el resultado a resolución completa en Canvas.

## Funcionalidad real

- **Edición instantánea:** previsualización a 60 FPS en el escenario oscuro mientras ajustas los deslizadores y botón «Restablecer» para volver al original.
- **Exportación fiel:** aplica exactamente la misma cadena `ctx.filter` + transformaciones geométricas (`rotate`/`scale`) sobre Canvas 2D y descarga en JPG, PNG o WebP.

## Estructura del Vertical Slice

- `photo-editor.definition.ts` — Registro y carga diferida.
- `photo-editor.logic.ts` — `DEFAULT_PHOTO_EDIT`, `buildPhotoFilterString` y `exportEditedPhoto`.
- `photo-editor.component.ts` / `.html` / `.scss` — Estudio de edición fotográfica.
- `photo-editor.spec.ts` — Pruebas de generación de la cadena de filtros.

## Limitaciones reales

- El soporte de `ctx.filter` depende de navegadores modernos (Chrome, Edge, Firefox y Safari 17.2+).
