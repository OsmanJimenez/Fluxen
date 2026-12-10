# Random Base64 / Key Generator (`random-base64`)

Generador criptográfico local de claves secretas y tokens aleatorios a partir de `crypto.getRandomValues`, mostrando simultáneamente sus codificaciones `Base64`, `Base64URL` y `Hex`.

## Qué hace esta feature
- Ofrece presets estándar de seguridad (`128`, `192`, `256`, `384`, `512` bits) y ajuste libre entre 8 y 128 bytes (hasta 256 bytes por lógica).
- Codifica los mismos bytes aleatorios en `Base64`, `Base64URL` (sin `+/=`, apto para URLs y JWT) y `Hex`.
- Permite generar hasta 10 claves por lote y copiar cada representación con `atrCopyButton`.

## Archivos de la slice
- `random-base64.definition.ts`: definición y manifiesto lazy.
- `random-base64.logic.ts`: generación de lotes de claves y triple codificación consistente.
- `random-base64.component.{ts,html,scss}`: presets en bits, sliders y tarjetas de clave.
- `random-base64.spec.ts`: comprueba que `Base64`, `Base64URL` y `Hex` representan exactamente los mismos bytes.

## Limitaciones reales
- Las claves se generan exclusivamente en memoria del navegador y desaparecen al recargar o regenerar.
