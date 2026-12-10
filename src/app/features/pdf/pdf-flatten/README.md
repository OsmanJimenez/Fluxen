# Flatten PDF Form (`pdf-flatten`)

## Propósito
PDF Flatten PDF Form Turn filled-in form fields into fixed page content

## Ficha técnica
- **ID:** `pdf-flatten`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-flatten`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-flatten.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-flatten.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
