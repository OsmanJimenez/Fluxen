import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CURL_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "curl-converter",
  "name": "cURL Conversor",
  "shortDescription": "cURL Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "cURL Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "curl-converter",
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
    "converter",
    "curl converter",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const CURL_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'curl-converter',
  title: "cURL Conversor",
  shortDescription: "cURL Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/curl-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./curl-converter.component').then((m) => m.CurlConverterComponent),
};

export const CURL_CONVERTER_FEATURE: FeatureEntry = {
  definition: CURL_CONVERTER_DEFINITION,
  manifest: CURL_CONVERTER_MANIFEST,
};
