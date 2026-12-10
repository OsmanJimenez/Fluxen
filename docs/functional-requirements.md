# Requisitos Funcionales y No Funcionales — Fluxen Universal

## Requisitos Funcionales (RF)
- **RF-01 Catálogo Universal:** Registro único (`ToolRegistryService`) para las 551+ herramientas (549 de paridad JellyKit + exclusivas de Fluxen) que alimenta navegación, búsqueda, Command Palette (`Ctrl+K`), rutas `/tool/:id`, recomendaciones y capacidades para Orbit.
- **RF-02 Arquetipos de Experiencia:** Cada herramienta selecciona su experiencia óptima (`file-workspace`, `text-transform`, `calculator`, `generator`, `business-doc`, `audio-synth`, `recorder`, `http-client`, `playground`, `pipeline`).
- **RF-03 Previsualización Universal:** Todas las herramientas visualizables muestran resultado en vivo antes de exportar/descargar.
- **RF-04 Flujos Combinables (Pipelines):** Encadenamiento secuencial de operaciones compatibles sin descargas intermedias, con validación de tipos de artefacto, vista intermedia y guardado/importación JSON.
- **RF-05 Privacidad Real:** Procesamiento 100% local en el dispositivo. Únicamente el Cliente HTTP realiza solicitudes de red iniciadas explícitamente por el usuario y marcadas con insignia `Red externa`.
- **RF-06 Preservación de Línea Base:** Se conservan intactas las 22 herramientas existentes de Fluxen v0.2.0 y sus 16 pruebas de regresión.

## Requisitos No Funcionales (RNF)
- **RNF-01 Rendimiento:** Carga diferida por ruta y motor; bundle inicial transferido objetivo <= 500 KB (línea base actual: 134.41 kB); LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- **RNF-02 PWA y Offline:** Instalable en GitHub Pages (`--base-href=/Fluxen/`), shell offline vía `ngsw-config.json`.
- **RNF-03 Accesibilidad:** Cumplimiento WCAG 2.2 AA, navegación por teclado, roles ARIA, contraste AA en temas claro y oscuro vía Atralume.
- **RNF-04 Seguridad:** Sin `eval` inseguro en contexto principal (playgrounds aislados en `<iframe sandbox="allow-scripts">`), Web Crypto API estándar (PBKDF2 + AES-GCM, SHA-256/384/512, HMAC, RSA/ECDSA/Ed25519), protección contra Zip Slip y fórmulas CSV.
