import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WHITESPACE_VISUALIZER_DEFINITION: ToolDefinition = {
  "id": "whitespace-visualizer",
  "name": "Espacios en blanco Visualizador",
  "shortDescription": "Espacios en blanco Visualizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Espacios en blanco Visualizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "whitespace-visualizer",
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
    "whitespace",
    "visualizer",
    "whitespace visualizer",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const WHITESPACE_VISUALIZER_MANIFEST: FeatureManifest = {
  id: 'whitespace-visualizer',
  title: "Espacios en blanco Visualizador",
  shortDescription: "Espacios en blanco Visualizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/whitespace-visualizer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./whitespace-visualizer.component').then((m) => m.WhitespaceVisualizerComponent),
};

export const WHITESPACE_VISUALIZER_FEATURE: FeatureEntry = {
  definition: WHITESPACE_VISUALIZER_DEFINITION,
  manifest: WHITESPACE_VISUALIZER_MANIFEST,
};
