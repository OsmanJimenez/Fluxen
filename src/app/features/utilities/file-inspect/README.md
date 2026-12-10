# Inspección de archivos (`file-inspect`)

## Propósito
Analiza archivos localmente mediante magic bytes para detectar extensiones engañosas e inspeccionar metadatos.

## Ficha técnica
- **ID:** `file-inspect`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/file-inspect`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `json`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `file-inspect.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `file-inspect.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La detección profunda de códecs internos depende de los encabezados del contenedor.
