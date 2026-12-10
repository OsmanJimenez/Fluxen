# Photo Editor (`photo-editor`)

## Propósito
Photo Editor 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `photo-editor`
- **Dominio:** `images`
- **Ruta:** `/#/tool/photo-editor`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `photo-editor.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `photo-editor.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
