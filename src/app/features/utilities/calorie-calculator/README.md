# Calorie Calculator (TDEE) (`calorie-calculator`)

## Propósito
Calorie Calculator (TDEE) Daily calories to maintain, lose or gain weight

## Ficha técnica
- **ID:** `calorie-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/calorie-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `calorie-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `calorie-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
