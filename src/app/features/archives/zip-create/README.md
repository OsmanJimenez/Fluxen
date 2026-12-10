# Crear ZIP (`zip-create`)

## Propósito
Comprime cualquier conjunto de archivos localmente en un contenedor ZIP estándar.

## Ficha técnica
- **ID:** `zip-create`
- **Dominio:** `archives`
- **Ruta:** `/#/tool/zip-create`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `zip`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Nombre del archivo ZIP** (`archiveName`, tipo `text`, valor por defecto: `fluxen-archivo.zip`)
- **Nivel de compresión (0 = almacenar, 9 = máximo)** (`level`, tipo `range`, valor por defecto: `6`)

## Estructura de la feature
- `zip-create.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `zip-create.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Archivos ya comprimidos (JPG, MP4, ZIP) muestran poca reducción adicional.
