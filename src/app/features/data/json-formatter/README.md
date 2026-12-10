# JSON Formatter (`json-formatter`)

## Propósito
JSON Formatter 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `json-formatter`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-formatter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-formatter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-formatter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `json-formatter.processor.ts` / `json-formatter.logic.ts` — Lógica de dominio desacoplada y pura.
- `json-formatter.spec.ts` — Pruebas unitarias y semánticas específicas de la feature.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
