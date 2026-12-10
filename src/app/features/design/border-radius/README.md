# Border Radius (`border-radius`)

Generador visual de `border-radius` CSS en modo de 4 esquinas (`px`/`%`) y modo elíptico avanzado de 8 valores para formas orgánicas.

## Funcionalidad real

- **Modo 4 esquinas:** control independiente o vinculado por esquina en `px` o `%`, colapsando automáticamente a notación corta cuando las 4 esquinas son iguales.
- **Modo elíptico (8 valores):** controla radios horizontales y verticales (`h1 h2 h3 h4 / v1 v2 v3 v4`) para siluetas orgánicas.
- **Presets rápidos:** Tarjeta, Cápsula, Gota y Orgánico.
- **Vista previa y copia:** muestra la silueta en vivo y genera la declaración `border-radius: ...;`.

## Estructura del Vertical Slice

- `border-radius.definition.ts` — Registro y carga diferida.
- `border-radius.logic.ts` — `buildSimpleBorderRadius`, `buildEllipticalBorderRadius` y `buildBorderRadiusCss`.
- `border-radius.component.ts` / `.html` / `.scss` — Interfaz interactiva de radios de esquina.
- `border-radius.spec.ts` — Pruebas de notación corta, asimétrica y elíptica.

## Limitaciones reales

- Genera `border-radius` estándar en `px` y `%`; no incluye `clip-path` poligonal.
