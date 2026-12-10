# SSH Key Generator (`ssh-key-generator`)

## Propósito
SSH Key Generator id_ed25519 / id_rsa key pairs ready for ~/.ssh and GitHub

## Ficha técnica
- **ID:** `ssh-key-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/ssh-key-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `ssh-key-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `ssh-key-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
