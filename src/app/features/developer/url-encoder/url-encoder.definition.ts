import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const URL_ENCODER_DEFINITION: ToolDefinition = {
  "id": "url-encoder",
  "name": "URL Codificador",
  "shortDescription": "URL Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "URL Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "url-encoder",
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
    "url",
    "encoder",
    "url encoder",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const URL_ENCODER_MANIFEST: FeatureManifest = {
  id: 'url-encoder',
  title: "URL Codificador",
  shortDescription: "URL Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/url-encoder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./url-encoder.component').then((m) => m.UrlEncoderComponent),
};

export const URL_ENCODER_FEATURE: FeatureEntry = {
  definition: URL_ENCODER_DEFINITION,
  manifest: URL_ENCODER_MANIFEST,
};
