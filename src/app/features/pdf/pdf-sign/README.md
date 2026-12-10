# Sign PDF (`pdf-sign`)

Permite dibujar una firma manuscrita en un lienzo táctil/ratón (PNG transparente) o escribir una firma tipográfica y estamparla en la página y coordenadas indicadas de un PDF.

## Qué hace esta feature
- Captura trazos con `PointerEvent` y embebe la imagen PNG o texto cursivo mediante `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-sign.definition.ts`, `pdf-sign.logic.ts`, `pdf-sign.component.{ts,html,scss}`, `pdf-sign.spec.ts`.

## Limitaciones reales
- Realiza firma visual incrustada en el contenido del PDF; no emite firmas criptográficas X.509/PAdES con certificado digital.
