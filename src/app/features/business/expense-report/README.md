# Expense Report (`expense-report`)

## Propósito
Expense Report Itemized expenses for reimbursement

## Ficha técnica
- **ID:** `expense-report`
- **Dominio:** `business`
- **Ruta:** `/#/tool/expense-report`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `expense-report.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `expense-report.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
