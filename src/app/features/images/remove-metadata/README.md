# Remove Metadata (`remove-metadata`)

## Propósito
Remove Metadata 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `remove-metadata`
- **Dominio:** `images`
- **Ruta:** `/#/tool/remove-metadata`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `remove-metadata.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-metadata.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
