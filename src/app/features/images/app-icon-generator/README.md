# App Icon Generator (`app-icon-generator`)

Generador local de paquetes completos de iconos de lanzamiento para **iOS** (`1024`, `180`, `167`, `152`, `120`) y **Android** (`512` + `mipmap-xxxhdpi` hasta `mipmap-mdpi`) organizados en carpetas dentro de un `.zip`.

## Funcionalidad real

- **11 tamaños oficiales:** genera iconos en `ios/` (siempre con fondo opaco según requisitos de App Store) y `android/mipmap-*/ic_launcher.png`.
- **Margen seguro y vista previa dual:** simula simultáneamente el recorte *squircle* de iOS y circular de Android con relleno y padding ajustables (`0–24%`).

## Estructura del Vertical Slice

- `app-icon-generator.definition.ts` — Registro y carga diferida.
- `app-icon-generator.logic.ts` — `APP_ICON_SPECS`, `filterIconSpecs` y `generateAppIconsZip`.
- `app-icon-generator.component.ts` / `.html` / `.scss` — Estudio de iconos móviles.
- `app-icon-generator.spec.ts` — Pruebas de filtrado de especificaciones por plataforma.

## Limitaciones reales

- Exporta los PNG en las carpetas estándar `ios/` y `android/mipmap-*`; no genera el JSON `Contents.json` de Xcode Asset Catalog.
