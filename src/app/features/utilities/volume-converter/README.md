# Volume Converter (`volume-converter`)

## Propósito
Volume Converter Convert volume units instantly

## Ficha técnica
- **ID:** `volume-converter`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/volume-converter`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `volume-converter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `volume-converter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
