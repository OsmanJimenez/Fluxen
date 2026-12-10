# RSA Key Generator (`rsa-key-generator`)

## Propósito
RSA Key Generator 2048–4096-bit RSA keys in PEM (SPKI / PKCS#8)

## Ficha técnica
- **ID:** `rsa-key-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/rsa-key-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `rsa-key-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `rsa-key-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
