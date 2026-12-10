# User-Agent Inspector (`user-agent`)

## Propósito
User-Agent Inspector Parse browser, engine, OS and device from a UA string

## Ficha técnica
- **ID:** `user-agent`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/user-agent`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `user-agent.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `user-agent.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
