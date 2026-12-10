# Bates Numbering (`pdf-bates`)

## Propósito
Sequential legal numbering like ACME-000001

## Ficha técnica
- **ID:** `pdf-bates`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-bates`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Prefijo Bates** (`prefix`, tipo `text`, valor por defecto: `EXP-`)

## Estructura de la feature
- `pdf-bates.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-bates.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
