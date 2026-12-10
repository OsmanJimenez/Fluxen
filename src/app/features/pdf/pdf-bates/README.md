# Bates Numbering (`pdf-bates`)

Estampa numeración legal secuencial Bates (ej. `ACME-000001`) con fuente monoespaciada `CourierBold` en cada página de un PDF.

## Qué hace esta feature
- Configura prefijo, sufijo, número de inicio, relleno con ceros (1–12 dígitos) y posición de estampado con vista previa instantánea.

## Archivos de la slice
- `pdf-bates.definition.ts`, `pdf-bates.logic.ts`, `pdf-bates.component.{ts,html,scss}`, `pdf-bates.spec.ts`.

## Limitaciones reales
- Opera sobre un PDF a la vez; para continuar secuencias en varios archivos, ajusta el campo "Número inicial".
