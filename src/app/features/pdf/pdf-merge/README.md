# Unir y organizar PDF (`pdf-merge`)

## Propósito
Organiza visualmente varios PDF por documentos o por páginas individuales sin rasterizar el contenido original.

## Ficha técnica
- **ID:** `pdf-merge`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-merge`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Nombre del PDF resultante** (`outputName`, tipo `text`, valor por defecto: `documento-unido.pdf`)

## Estructura de la feature
- `pdf-merge.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-merge.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Los PDF protegidos con contraseña deben desbloquearse antes de procesarlos.
