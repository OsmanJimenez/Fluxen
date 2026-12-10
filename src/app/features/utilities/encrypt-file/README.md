# Encrypt File (`encrypt-file`)

## Propósito
Encrypt File Lock any file with a password (AES-256-GCM)

## Ficha técnica
- **ID:** `encrypt-file`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/encrypt-file`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Contraseña AES-256-GCM** (`password`, tipo `text`, valor por defecto: ``)

## Estructura de la feature
- `encrypt-file.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `encrypt-file.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
