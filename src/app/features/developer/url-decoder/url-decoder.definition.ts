import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const URL_DECODER_DEFINITION: ToolDefinition = {
  "id": "url-decoder",
  "name": "URL Decoder",
  "shortDescription": "Text URL Decoder Decode percent-encoded URLs and parameters",
  "description": "Text URL Decoder Decode percent-encoded URLs and parameters",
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
  "operationId": "url-decoder",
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
    "decoder",
    "url decoder",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const URL_DECODER_MANIFEST: FeatureManifest = {
  id: 'url-decoder',
  title: "URL Decoder",
  shortDescription: "Text URL Decoder Decode percent-encoded URLs and parameters",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/url-decoder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./url-decoder.component').then((m) => m.UrlDecoderComponent),
};

export const URL_DECODER_FEATURE: FeatureEntry = {
  definition: URL_DECODER_DEFINITION,
  manifest: URL_DECODER_MANIFEST,
};
