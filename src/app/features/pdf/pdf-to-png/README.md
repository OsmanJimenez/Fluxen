# PDF to PNG (`pdf-to-png`)

## Propósito
PDF PDF to PNG Render pages as lossless PNG images

## Ficha técnica
- **ID:** `pdf-to-png`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-to-png`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Resolución / Escala (sin pérdida PNG)** (`scale`, tipo `range`, valor por defecto: `1.5`, unidad: x)

## Estructura de la feature
- `pdf-to-png.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-to-png.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
