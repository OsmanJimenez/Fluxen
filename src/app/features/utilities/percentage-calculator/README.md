# Percentage Calculator (`percentage-calculator`)

## Propósito
Percentage Calculator Percent of, what percent, change and difference

## Ficha técnica
- **ID:** `percentage-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/percentage-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `percentage-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `percentage-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `percentage-calculator.processor.ts` / `percentage-calculator.logic.ts` — Lógica de dominio desacoplada y pura.
- `percentage-calculator.spec.ts` — Pruebas unitarias y semánticas específicas de la feature.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
