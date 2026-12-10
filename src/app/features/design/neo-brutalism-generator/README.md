# Neo-Brutalism Generator (`neo-brutalism-generator`)

Generador de superficies y botones estilo Neo-Brutalism con bordes gruesos, sombras duras sin desenfoque y estados táctiles `:hover` / `:active`.

## Funcionalidad real

- **Controles completos:** color de relleno, color de tinta/borde, grosor de borde (`1–8px`), sombra dura `X`/`Y`, radio de esquina y conmutador de estados táctiles.
- **Presets curados:** Amarillo Acid, Menta, Coral y Lavanda.
- **Exportación CSS completa:** incluye transiciones y desplazamiento físico al presionar (`.neo-brutal:hover` y `.neo-brutal:active`).

## Estructura del Vertical Slice

- `neo-brutalism-generator.definition.ts` — Registro y carga diferida.
- `neo-brutalism-generator.logic.ts` — `NEO_BRUTAL_PRESETS` y `buildNeoBrutalStyles`.
- `neo-brutalism-generator.component.ts` / `.html` / `.scss` — Estudio visual neo-brutalista.
- `neo-brutalism-generator.spec.ts` — Pruebas de sombra dura y generación condicional de `:hover`/`:active`.

## Limitaciones reales

- Genera clases CSS listas para copiar; no exporta componentes específicos de frameworks externos.
