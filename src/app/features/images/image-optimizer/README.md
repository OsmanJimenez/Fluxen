# Image Optimizer (`image-optimizer`)

Optimizador rápido en un clic orientado a web que convierte imágenes a formato WebP con perfiles preconfigurados de calidad y resolución máxima.

## Funcionalidad real

- **4 perfiles WebP listos para producción:** Equilibrado (`82%`, máx. `2048px`), Web rápido (`74%`, máx. `1440px`), Miniatura (`70%`, máx. `800px`) y Alta fidelidad (`90%`, tamaño original).
- **Escalado inteligente sin ampliación artificial:** ajusta el lado mayor únicamente si supera el tope del perfil.
- **Retroalimentación inmediata:** muestra tamaño original, tamaño WebP, dimensiones finales y porcentaje real de ahorro.

## Estructura del Vertical Slice

- `image-optimizer.definition.ts` — Registro y carga diferida.
- `image-optimizer.logic.ts` — `WEBP_OPTIMIZER_PRESETS`, `fitWithinMaxEdge` y `optimizeToWebp`.
- `image-optimizer.component.ts` / `.html` / `.scss` — Interfaz optimizada de un clic.
- `image-optimizer.spec.ts` — Pruebas de ajuste proporcional sin upscaling y rangos de perfiles.

## Limitaciones reales

- Exporta únicamente a WebP mediante el codificador nativo del navegador; para elegir entre JPG, PNG o WebP con ajuste fino de calidad usa `image-compress`.
