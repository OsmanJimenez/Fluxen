# Fluxen

> **Transform. Optimize. Create.** — Suite universal de procesamiento de archivos 100 % local y orientada a la privacidad, directamente en el navegador.

[![Live App](https://img.shields.io/badge/Demo-GitHub%20Pages-4F46E5?logo=githubpages&logoColor=white)](https://osmanjimenez.github.io/Fluxen/)
[![Angular](https://img.shields.io/badge/Angular-22-dd0031?logo=angular)](https://angular.dev/)
[![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-5A0FC8?logo=pwa&logoColor=white)](ngsw-config.json)
[![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local-10B981)](#principios-de-diseño)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](THIRD_PARTY_NOTICES.md)

**Fluxen** reúne **18+ herramientas especializadas** para convertir, comprimir, editar, empaquetar e inspeccionar imágenes, PDFs, documentos Office, vídeo, audio, archivos ZIP y datos tabulares sin subir un solo byte a servidores externos.

---

## Tabla de contenidos

- [Principios de diseño](#principios-de-diseño)
- [Catálogo de herramientas](#catálogo-de-herramientas)
- [Stack tecnológico](#stack-tecnológico)
- [Inicio rápido](#inicio-rápido)
- [Scripts disponibles](#scripts-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Documentación técnica](#documentación-técnica)
- [Licencia y autor](#licencia-y-autor)

---

## Principios de diseño

- **100 % frontend y local:** todo el procesamiento ocurre en el dispositivo del usuario mediante APIs nativas del navegador y motores compilados localmente.
- **Cero backend y cero envíos remotos:** tus documentos, fotos, audios y vídeos nunca salen de tu navegador.
- **Sin cuentas, sin anuncios, sin telemetría:** abre la herramienta y trabaja al instante.
- **Carga diferida de motores (*lazy loading*):** cada motor pesado (PDF, WebCodecs, ZIP, CSV) se carga únicamente cuando ejecutas la herramienta que lo requiere.
- **PWA instalable y costo USD 0/mes:** desplegada como sitio estático en GitHub Pages con soporte offline mediante Angular Service Worker.

---

## Catálogo de herramientas

| Categoría | Herramientas disponibles | Motor local |
| --- | --- | --- |
| **Imágenes** | Convertir formatos (`PNG ↔ JPG ↔ WebP`), Comprimir con comparativa visual, Redimensionar manteniendo proporción | Browser Canvas API (nativo) |
| **PDF** | Unir y organizar páginas, Dividir por rangos o bloques, Rotar páginas, PDF a imágenes, Imágenes a PDF | `@cantoo/pdf-lib` + `pdfjs-dist` (worker local) |
| **Office** | Word (`DOCX`) a PDF, PowerPoint (`PPTX`) a PDF, Excel (`XLSX`) a PDF *(conversión estructural declarada)* | `@zip.js/zip.js` + `@cantoo/pdf-lib` |
| **Vídeo** | Convertir vídeo (`MP4` / `WebM`), Comprimir vídeo ajustando resolución y bitrate | `mediabunny` + WebCodecs |
| **Audio** | Extraer audio de vídeo, Convertir audio (`WAV` / `M4A` / `OGG`) | `mediabunny` + WebCodecs / Web Audio API |
| **Comprimidos** | Crear archivo ZIP, Explorar y extraer ZIP *(protección anti Zip-Slip y contra bombas de descompresión)* | `@zip.js/zip.js` |
| **Datos** | `CSV → JSON`, `JSON → CSV/TSV`, `XLSX → CSV` | `papaparse` + lector OOXML local |
| **Utilidades** | Inspección binaria de archivos (*magic bytes*, MIME real, cabecera hex), Cálculo y verificación de hashes (`SHA-256` / `512` / `384` / `1`) | Binary Inspector + Web Crypto API |

---

## Stack tecnológico

| Área | Tecnologías |
| --- | --- |
| **Framework & UI** | Angular 22, TypeScript 6, `@osmanjimenez/atralume`, Taiga UI 5 |
| **Motores Multimedia y Documentos** | `@cantoo/pdf-lib`, `pdfjs-dist`, `mediabunny`, `@zip.js/zip.js`, `papaparse` |
| **Offline & PWA** | `@angular/service-worker`, Web Crypto API, Canvas API, WebCodecs |
| **Calidad & Testing** | Vitest, JSDOM, TypeScript estricto |

---

## Inicio rápido

```bash
git clone https://github.com/OsmanJimenez/Fluxen.git
cd Fluxen
npm install
npm start
```

Abre **[http://localhost:4340](http://localhost:4340)** en tu navegador.

---

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm start` | Servidor de desarrollo en `http://localhost:4340` |
| `npm run typecheck` | Verificación estricta de tipos en código de app y tests |
| `npm test` | Ejecuta la suite de pruebas unitarias con Vitest |
| `npm run test:watch` | Ejecuta Vitest en modo observador |
| `npm run build` | Compilación de producción PWA |
| `npm run build:pages` | Build estático con `--base-href=/Fluxen/` para GitHub Pages |
| `npm run verify` | Puerta completa de calidad (`typecheck` + `test` + `build`) |

---

## Estructura del proyecto

```text
Fluxen/
├── src/                    # Código fuente Angular 22, herramientas y motores locales
├── public/                 # Activos estáticos y manifiesto PWA
├── docs/
│   ├── architecture/       # Arquitectura y arquetipos
│   ├── research/           # Evaluación de motores y PoCs
│   ├── security/           # Privacidad y modelo de amenazas
│   └── tools/              # Matriz de compatibilidad y roadmap
├── ngsw-config.json        # Configuración del Service Worker PWA
└── .github/workflows/      # Despliegue automatizado a GitHub Pages
```

---

## Documentación técnica

- [Arquitectura y arquetipos](docs/architecture/overview.md)
- [Investigación técnica, PoCs y motores](docs/research/engine-evaluation.md)
- [Matriz real de compatibilidad y roadmap](docs/tools/compatibility-matrix.md)
- [Seguridad y modelo de amenazas](docs/security/privacy.md)
- [Licencias de terceros](THIRD_PARTY_NOTICES.md)

---

## Licencia y autor

Distribuido bajo licencia **MIT**.

**Osman Armando Jimenez Cortes**  
[Portafolio](https://osmanjimenez.com/) · [GitHub](https://github.com/OsmanJimenez)
