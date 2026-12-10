# UUID Generator (`uuid-generator`)

## Propósito
UUID Generator 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `uuid-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/uuid-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `uuid-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `uuid-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
