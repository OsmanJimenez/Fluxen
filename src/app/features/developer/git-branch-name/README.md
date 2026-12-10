# Git Branch Name Generator (`git-branch-name`)

## Propósito
Git Branch Name Generator Clean branch names from a ticket and description

## Ficha técnica
- **ID:** `git-branch-name`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/git-branch-name`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `git-branch-name.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `git-branch-name.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
