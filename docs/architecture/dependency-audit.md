# Auditoría Arquitectónica y Mapa de Dependencias — Fluxen (Etapa A)

## 1. Diagnóstico de Línea Base (Pre-Reconstrucción)

| Archivo / Módulo | Líneas | Defecto Arquitectónico | Acoplamiento |
|---|---:|---|---|
| `src/app/core/registries/universal-catalog.data.ts` | ~5,910 | Catálogo monolítico centralizado | Concentra 528 definiciones en un único archivo |
| `src/app/workspace/tool-workspace.component.ts` | ~1,310 | God Component | Condicionales por ID/arquetipo para 546 herramientas |
| `src/app/core/registries/tool-registry.service.ts` | ~1,045 | God Registry | Mezcla definiciones base + búsqueda + compatibilidad |
| `src/app/engines/dev/dev-text.engine.ts` | ~755 | God Engine (`switch(operationId)`) | >100 operaciones acopladas en una sola función |
| `src/app/engines/utilities/calculator.engine.ts` | ~620 | God Engine (`switch(operationId)`) | >80 calculadoras acopladas |
| `src/app/engines/pdf/pdf-lib.engine.ts` | ~565 | God Engine | 25+ operaciones PDF en una sola clase |
| `src/app/engines/image/canvas-image.engine.ts` | ~410 | God Engine | 60+ operaciones de imagen acopladas |

## 2. Arquitectura Objetivo (Feature-First / Vertical Slices)

- **`src/app/infrastructure/`**: Capacidades técnicas puras y cohesivas sin `switch(operationId)` (`images/canvas-io.ts`, `pdf/pdfjs-runtime.ts`, `files/file-download.ts`).
- **`src/app/shared/contracts/feature-manifest.contract.ts`**: Contrato descentralizado `FeatureManifest` con `experienceKind` discriminado (`transformer`, `generator`, `calculator`, `inspector`, `viewer`, `editor`, `comparator`, `capturer`, `playground`) y `loadComponent` diferido.
- **`src/app/core/catalog/feature-manifests.ts` & `src/app/core/routing/feature-routes.ts`**: Registro ligero y generación automática de rutas standalone lazy-loaded (`/tool/<id>`) que ejecutan cada vertical slice directamente sin pasar por `ToolWorkspaceComponent` ni motores monolíticos.
- **`src/app/features/<domain>/<tool-id>/`**: Vertical slices autónomos propietarios de su definición, lógica/procesador, interfaz específica y pruebas semánticas.
- **`src/app/core/architecture/architecture-boundaries.spec.ts`**: Puerta automatizada que bloquea dependencias prohibidas (`infrastructure → features`, `slice → motores monolíticos`, `slice A → implementación privada de slice B`).

## 3. Estrategia de Migración Incremental (Strangler Fig)
Las rutas de vertical slices migradas se registran **antes** de la ruta legacy `tool/:id`. Cada herramienta migrada queda completamente desacoplada de los motores monolíticos y de `ToolWorkspaceComponent`, permitiendo migrar el catálogo de forma segura sin regresiones y eliminar los motores obsoletos conforme queden sin consumidores.
