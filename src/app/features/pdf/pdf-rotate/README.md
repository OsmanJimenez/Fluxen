# Rotar páginas PDF (`pdf-rotate`)

## Propósito
Aplica rotación en sentido horario por página individual en la vista previa o en bloque para varios documentos.

## Ficha técnica
- **ID:** `pdf-rotate`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-rotate`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Ángulo en lote (para múltiples PDF)** (`angle`, tipo `select`, valor por defecto: `90`)
- **Rango en lote (vacío = todas)** (`pageRange`, tipo `text`, valor por defecto: ``)

## Estructura de la feature
- `pdf-rotate.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-rotate.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La rotación se suma de forma no destructiva a la orientación original.
