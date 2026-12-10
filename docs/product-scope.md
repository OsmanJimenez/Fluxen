# Fluxen — Alcance del Producto y Estrategia de Expansión

## Resumen Ejecutivo
Fluxen evoluciona de una suite local de 22 herramientas de archivos (v0.2.0) a una **Suite Universal de Herramientas Digitales** con paridad funcional frente al catálogo verificado de JellyKit (**549 herramientas únicas** extraídas de 13 categorías), más capacidades exclusivas de Fluxen (`xlsx-to-csv`, pipelines combinables y organización visual avanzada), alcanzando **550+ herramientas funcionales** 100% en el navegador.

## Inventario Verificado (Etapa 0)
- **Entradas brutas en categorías de JellyKit:** 698 (737 incluyendo enlaces de navegación globales).
- **Herramientas únicas deduplicadas:** **549** (`docs/tool-inventory.json`).
- **Línea base real en Fluxen v0.2.0:** 22 herramientas registradas + 5 atajos de conversión (16 pruebas unitarias/integración activas, bundle inicial transferido: 134.41 kB).
- **Desglose por categoría primaria:**
  - `developer`: 109
  - `images`: 99
  - `utilities`: 81
  - `pdf`: 60
  - `text`: 50
  - `data`: 38
  - `media`: 35
  - `design`: 21
  - `business`: 20
  - `social`: 16
  - `files`: 12
  - `security`: 8

## Restricciones Inmutables
- Angular 22 + Signals + `@osmanjimenez/atralume` como sistema de diseño oficial.
- Procesamiento 100% local en el dispositivo del usuario (sin backend, sin telemetría, sin cuentas, sin publicidad).
- Despliegue estático en GitHub Pages (`--base-href=/Fluxen/`) y PWA instalable.
- Carga diferida de motores, vistas y recursos pesados.
- Cero herramientas simuladas: las capacidades con limitaciones reales de navegador (como cifrado PDF estándar sin WASM externo o compilación TeX completa) declaran explícitamente su alcance real.
