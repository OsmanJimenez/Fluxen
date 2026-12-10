# PDF to JPG (`pdf-to-jpg`)

## Propósito
PDF PDF to JPG Render pages as JPEG images

## Ficha técnica
- **ID:** `pdf-to-jpg`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-to-jpg`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `jpg`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Resolución / Escala** (`scale`, tipo `range`, valor por defecto: `1.5`, unidad: x)
- **Calidad JPEG** (`quality`, tipo `range`, valor por defecto: `88`, unidad: %)
- **Color de fondo (JPEG sin transparencia)** (`backgroundColor`, tipo `select`, valor por defecto: `#ffffff`)

## Estructura de la feature
- `pdf-to-jpg.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-to-jpg.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
