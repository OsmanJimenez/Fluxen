# Arquitectura de Software — Fluxen

## 1. Principio de diseño

El núcleo de Fluxen es completamente independiente de los formatos y motores concretos. La interfaz interactúa únicamente con registros tipados y con el `ProcessingOrchestratorService`.

## 2. Capas principales

- **Application Layer (`src/app/features/`, `src/app/app.component.ts`):** Navegación, tema claro/oscuro, flujo orientado a herramientas y flujo orientado a archivos.
- **Registries (`src/app/core/registries/`):**
  - `FormatRegistryService`: formatos soportados y `ConversionGraph` verificado (sin inferencias silenciosas).
  - `ToolRegistryService`: 24 contratos de herramientas Fase 1, búsqueda multifaceta y emparejamiento por formato detectado.
  - `EngineRegistryService`: descriptores y resolución perezosa (`import(...)`) para evitar descargar motores no utilizados.
- **Processing Orchestrator (`src/app/core/processing/processing-orchestrator.service.ts`):** Validaciones de cantidad/capacidades, cancelación real con `AbortController`, progreso determinado/indeterminado, medición de duración, gestión y revocación de `Object URLs` y descarga agrupada ZIP.
- **Engine Adapters (`src/app/engines/`):** Adaptadores desacoplados que implementan `EngineAdapter`. Ningún componente UI importa librerías de procesamiento directamente.
- **Workspace (`src/app/workspace/`):** Espacio reutilizable `ToolWorkspaceComponent` y `WorkspaceHandoffService` para transferir archivos desde el flujo orientado a archivos en inicio.
- **Capabilities & Storage (`src/app/core/capabilities/`, `src/app/core/storage/`):** Detección real de capacidades del navegador, persistencia mínima de preferencias y gestión de caché local.

## 3. Arquetipos reutilizables establecidos

1. **`file-tool` / `conversion-tool`:** Declaración de contrato `ToolDefinition` en `ToolRegistryService` + arista verificada en `FormatRegistryService`.
2. **`engine-adapter`:** Clase en `src/app/engines/<familia>/` que implementa `EngineAdapter`, respeta `AbortSignal`, reporta `EngineProgress` real y se registra en `EngineRegistryService` mediante `import()` diferido.
3. **`privacy-test`:** Prueba de integración en Vitest que espía `globalThis.fetch` para confirmar cero tráfico de red durante la ejecución del motor.
4. **`tool-playground`:** Ruta `/playground` para validar componentes Atralume, temas claro/oscuro, estados vacíos/error/carga y la matriz real de conversiones.

