# PDF to HTML (`pdf-to-html`)

## Propósito
PDF PDF to HTML Convert the text layer into simple semantic HTML

## Ficha técnica
- **ID:** `pdf-to-html`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-to-html`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `structural`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `html`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-to-html.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-to-html.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
