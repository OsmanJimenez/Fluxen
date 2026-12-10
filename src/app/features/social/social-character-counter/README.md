# Social Character Counter (`social-character-counter`)

Contador en tiempo real de caracteres, palabras, hashtags, menciones y enlaces frente a los límites oficiales de las principales redes sociales.

## Qué hace esta feature
- Cuenta puntos de código Unicode reales (`Array.from(text).length`) además de palabras, líneas, `#hashtags`, `@menciones` y URLs.
- Evalúa simultáneamente 9 formatos: X/Twitter (280), Bluesky (300), Threads (500), Mastodon (500), Instagram Caption (2 200), TikTok (2 200), LinkedIn (3 000), YouTube Título (100) y YouTube Descripción (5 000).
- Muestra barras de progreso visuales y alertas de exceso por plataforma.

## Archivos de la slice
- `social-character-counter.definition.ts`: definición y manifiesto lazy.
- `social-character-counter.logic.ts`: análisis de texto y evaluación de límites por plataforma.
- `social-character-counter.component.{ts,html,scss}`: editor y panel de tarjetas con barras de ocupación.
- `social-character-counter.spec.ts`: comprueba conteo de entidades y detección de exceso por red.

## Limitaciones reales
- X/Twitter acorta internamente URLs mediante `t.co` (23 caracteres); este contador mide la longitud literal del texto ingresado.
