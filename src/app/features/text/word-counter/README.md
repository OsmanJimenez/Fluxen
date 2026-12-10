# Word Counter (`word-counter`)

## Propósito
Word Counter 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `word-counter`
- **Dominio:** `text`
- **Ruta:** `/#/tool/word-counter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `word-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `word-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
