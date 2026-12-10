# Delete Pages (`pdf-delete-pages`)

## Propósito
PDF Delete Pages Remove unwanted pages

## Ficha técnica
- **ID:** `pdf-delete-pages`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-delete-pages`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Páginas a eliminar (ej. 1,3-4)** (`pageRange`, tipo `text`, valor por defecto: `1`)

## Estructura de la feature
- `pdf-delete-pages.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-delete-pages.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
