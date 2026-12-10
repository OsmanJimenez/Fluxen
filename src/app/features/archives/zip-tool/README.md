# ZIP Extractor (`zip-tool`)

## Propósito
ZIP Extractor 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `zip-tool`
- **Dominio:** `archives`
- **Ruta:** `/#/tool/zip-tool`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `zip-tool.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `zip-tool.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
