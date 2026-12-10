# Screenshot Studio (`screenshot-studio`)

## Propósito
Screenshot Studio 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `screenshot-studio`
- **Dominio:** `images`
- **Ruta:** `/#/tool/screenshot-studio`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `screenshot-studio.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `screenshot-studio.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
