# Decrypt File (`decrypt-file`)

## Propósito
Decrypt File Open a .enc file encrypted with Encrypt File

## Ficha técnica
- **ID:** `decrypt-file`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/decrypt-file`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Contraseña para descifrar** (`password`, tipo `text`, valor por defecto: ``)

## Estructura de la feature
- `decrypt-file.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `decrypt-file.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
