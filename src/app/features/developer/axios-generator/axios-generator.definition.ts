import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AXIOS_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "axios-generator",
  "name": "Axios Code Generator",
  "shortDescription": "Axios Code Generator Axios request code for any request",
  "description": "Axios Code Generator Axios request code for any request",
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
  "operationId": "axios-generator",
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
    "axios",
    "generator",
    "axios code generator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const AXIOS_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'axios-generator',
  title: "Axios Code Generator",
  shortDescription: "Axios Code Generator Axios request code for any request",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/axios-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./axios-generator.component').then((m) => m.AxiosGeneratorComponent),
};

export const AXIOS_GENERATOR_FEATURE: FeatureEntry = {
  definition: AXIOS_GENERATOR_DEFINITION,
  manifest: AXIOS_GENERATOR_MANIFEST,
};
