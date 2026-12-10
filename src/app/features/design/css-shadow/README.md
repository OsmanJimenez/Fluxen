# Shadow Generator (`css-shadow`)

Constructor interactivo de sombras CSS `box-shadow` multicapa con soporte para sombras externas e internas (`inset`), opacidad RGBA y vista previa en vivo.

## Funcionalidad real

- **Hasta 6 capas independientes:** controla desplazamiento X/Y, desenfoque (`blur`), expansión (`spread`), color, opacidad y modo `inset`.
- **Presets listos para usar:** Elevación suave, Tarjeta flotante, Neo-brutal e Interna.
- **Lienzo configurable:** ajusta el color de fondo del escenario y de la tarjeta para validar la sombra sobre superficies claras u oscuras.
- **Exportación CSS:** genera la regla `box-shadow: ...;` lista para copiar.

## Estructura del Vertical Slice

- `css-shadow.definition.ts` — Definición y carga diferida.
- `css-shadow.logic.ts` — `SHADOW_PRESETS`, `hexWithOpacityToRgba`, `buildBoxShadowValue` y `buildBoxShadowCss`.
- `css-shadow.component.ts` / `.html` / `.scss` — Estudio visual multicapa.
- `css-shadow.spec.ts` — Pruebas de conversión RGBA, multicapa e `inset`.

## Limitaciones reales

- Genera `box-shadow` estándar (para filtros sobre formas SVG/PNG con transparencia irregular se requiere `filter: drop-shadow()`).
