# Comprimir video (`video-compress`)

## Propósito
Recodifica video localmente mediante WebCodecs y reproduce el resultado para verificar calidad visual.

## Ficha técnica
- **ID:** `video-compress`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-compress`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `mp4`, `webm`, `mov`, `mkv`
- **Formatos de salida:** `mp4`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Resolución máxima** (`maxHeight`, tipo `select`, valor por defecto: `720`)
- **Bitrate objetivo (Mbps)** (`bitrateMbps`, tipo `range`, valor por defecto: `2`, unidad: Mbps)

## Estructura de la feature
- `video-compress.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-compress.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Requiere WebCodecs. Videos extensos dependen del hardware local.
