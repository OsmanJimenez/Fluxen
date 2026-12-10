# Profile Picture Maker (`profile-picture-maker`)

## Propósito
Image Profile Picture Maker Square or round avatars from any photo

## Ficha técnica
- **ID:** `profile-picture-maker`
- **Dominio:** `social`
- **Ruta:** `/#/tool/profile-picture-maker`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `profile-picture-maker.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `profile-picture-maker.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
