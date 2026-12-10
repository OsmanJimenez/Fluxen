# Subnet Splitter (`cidr-splitter`)

## Propósito
Subnet Splitter Divide a network into equal smaller subnets

## Ficha técnica
- **ID:** `cidr-splitter`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/cidr-splitter`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `cidr-splitter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `cidr-splitter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
