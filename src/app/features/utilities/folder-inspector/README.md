# Folder Overview (`folder-inspector`)

## Propósito
Folder Overview Count files by type across a dropped folder

## Ficha técnica
- **ID:** `folder-inspector`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/folder-inspector`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `folder-inspector.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `folder-inspector.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
