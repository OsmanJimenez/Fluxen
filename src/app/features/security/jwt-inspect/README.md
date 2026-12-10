# Token Inspector (`jwt-inspect`)

## Propósito
Token Inspector Check a JWT’s claims and expiry before using it

## Ficha técnica
- **ID:** `jwt-inspect`
- **Dominio:** `security`
- **Ruta:** `/#/tool/jwt-inspect`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `jwt-inspect.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `jwt-inspect.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
