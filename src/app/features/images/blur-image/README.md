# Blur Image (`blur-image`)

## Propósito
Aplica desenfoque suavizado real (aproximación gaussiana mediante filtro de caja separable horizontal + vertical multipasada) directamente sobre los píxeles RGBA de la imagen en el navegador, con previsualización instantánea antes/después.

## Ficha técnica
- **ID:** `blur-image`
- **Dominio:** `images`
- **Ruta:** `/#/tool/blur-image`
- **Procesamiento:** 100 % local en Canvas, sin dependencias del motor monolítico `CanvasImageEngine`.
- **Formatos de entrada:** `png`, `jpg`, `webp`, `avif`, `bmp`
- **Formatos de salida:** `png`, `webp`, `jpg`

## Parámetros funcionales
- **Radio de desenfoque (`radius`):** `0` a `20` px. Controla la amplitud del suavizado. Con `0` conserva la imagen original sin modificar.
- **Pasadas (`passes`):** `1` a `3`. Incrementa la suavidad tipo gaussiana aplicando múltiples pasadas separables.

## Estructura de la feature
- `blur-image.definition.ts` — Metadatos y `FeatureManifest` lazy-loaded.
- `blur-image.processor.ts` — Algoritmo puro y determinista `applyBlurImage()`.
- `blur-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `blur-image.spec.ts` — Pruebas semánticas verificando difusión real de energía en píxeles y respuesta al parámetro `radius`.
- `README.md` — Esta documentación.

## Privacidad y limitaciones
- Los píxeles nunca salen del dispositivo del usuario.
- El desenfoque se aplica sobre toda la imagen; para censura selectiva por bloques utiliza `image-pixelate` o `image-redact`.
