# Dice Roller & Coin Flip (`dice-roller`)

## Propósito
Dice Roller & Coin Flip Roll any dice (d4–d100) or flip a coin

## Ficha técnica
- **ID:** `dice-roller`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/dice-roller`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `dice-roller.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `dice-roller.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
