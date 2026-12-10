import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FETCH_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "fetch-generator",
  "name": "fetch() Code Generador",
  "shortDescription": "fetch() Code Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "fetch() Code Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "fetch-generator",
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
    "fetch",
    "generator",
    "fetch() code generator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const FETCH_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'fetch-generator',
  title: "fetch() Code Generador",
  shortDescription: "fetch() Code Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/fetch-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./fetch-generator.component').then((m) => m.FetchGeneratorComponent),
};

export const FETCH_GENERATOR_FEATURE: FeatureEntry = {
  definition: FETCH_GENERATOR_DEFINITION,
  manifest: FETCH_GENERATOR_MANIFEST,
};
