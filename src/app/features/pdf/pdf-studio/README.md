# PDF Studio (`pdf-studio`)

## Propósito
PDF Studio 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `pdf-studio`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-studio`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-studio.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-studio.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
