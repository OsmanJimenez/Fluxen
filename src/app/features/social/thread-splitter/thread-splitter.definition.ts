import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const THREAD_SPLITTER_DEFINITION: ToolDefinition = {
  "id": "thread-splitter",
  "name": "Thread Divisor",
  "shortDescription": "Thread Divisor: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "Thread Divisor: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "category": "social",
  "icon": "fx-social",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "thread-splitter",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "thread",
    "splitter",
    "thread splitter",
    "social"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const THREAD_SPLITTER_MANIFEST: FeatureManifest = {
  id: 'thread-splitter',
  title: "Thread Divisor",
  shortDescription: "Thread Divisor: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'transformer',
  route: 'tool/thread-splitter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./thread-splitter.component').then((m) => m.ThreadSplitterComponent),
};

export const THREAD_SPLITTER_FEATURE: FeatureEntry = {
  definition: THREAD_SPLITTER_DEFINITION,
  manifest: THREAD_SPLITTER_MANIFEST,
};
