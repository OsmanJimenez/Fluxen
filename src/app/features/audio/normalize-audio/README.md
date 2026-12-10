# Normalize Audio (`normalize-audio`)

Normaliza el nivel máximo (Peak Normalization) de un audio al techo dBFS elegido sin alterar su rango dinámico.

## Archivos de la slice
- `normalize-audio.definition.ts`, `normalize-audio.logic.ts`, `normalize-audio.component.{ts,html,scss}`, `normalize-audio.spec.ts`.

## Limitaciones reales
- Normalización por pico (Peak), no por sonoridad perceptual LUFS (EBU R128).
