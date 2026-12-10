import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CURL_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "curl-generator",
  "name": "cURL Generador",
  "shortDescription": "cURL Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "cURL Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "curl-generator",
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
    "curl",
    "generator",
    "curl generator",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const CURL_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'curl-generator',
  title: "cURL Generador",
  shortDescription: "cURL Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/curl-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./curl-generator.component').then((m) => m.CurlGeneratorComponent),
};

export const CURL_GENERATOR_FEATURE: FeatureEntry = {
  definition: CURL_GENERATOR_DEFINITION,
  manifest: CURL_GENERATOR_MANIFEST,
};
