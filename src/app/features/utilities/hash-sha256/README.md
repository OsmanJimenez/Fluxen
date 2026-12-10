# Cálculo SHA-256 (`hash-sha256`)

## Propósito
Genera hashes criptográficos mediante Web Crypto API nativa con verificación directa contra un hash esperado.

## Ficha técnica
- **ID:** `hash-sha256`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/hash-sha256`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `json`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Algoritmo** (`algorithm`, tipo `select`, valor por defecto: `SHA-256`)
- **Hash esperado (opcional, para verificación)** (`expectedHash`, tipo `text`, valor por defecto: ``)

## Estructura de la feature
- `hash-sha256.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `hash-sha256.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Web Crypto API requiere contexto seguro (HTTPS o localhost).
