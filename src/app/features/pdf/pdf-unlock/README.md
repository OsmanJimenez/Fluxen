# PDF Unlock (`pdf-unlock`)

## Propósito
PDF Unlock 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `pdf-unlock`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-unlock`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-unlock.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-unlock.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- El descifrado de PDF protegidos con contraseña requiere un motor WASM dedicado (qpdf) no empaquetado.
