# Explorar y extraer ZIP (`zip-extract`)

## Propósito
Explora la estructura de un archivo ZIP sin descomprimir todo en memoria, protege contra Zip-Slip y extrae solo lo que necesites.

## Ficha técnica
- **ID:** `zip-extract`
- **Dominio:** `archives`
- **Ruta:** `/#/tool/zip-extract`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `zip`
- **Formatos de salida:** `*`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `zip-extract.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `zip-extract.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Límite de seguridad anti bombas de descompresión: 500 archivos o 512 MB por operación.
- Solo admite archivos ZIP estándar.
