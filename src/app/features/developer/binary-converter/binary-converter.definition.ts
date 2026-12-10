import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BINARY_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "binary-converter",
  "name": "Text ⇄ Binary",
  "shortDescription": "Text Text ⇄ Binary Text to 8-bit binary and back",
  "description": "Text Text ⇄ Binary Text to 8-bit binary and back",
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
  "operationId": "binary-converter",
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
    "binary",
    "converter",
    "text ⇄ binary",
    "developer"
  ],
  "sampleInput": "Fluxen"
};

export const BINARY_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'binary-converter',
  title: "Text ⇄ Binary",
  shortDescription: "Text Text ⇄ Binary Text to 8-bit binary and back",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/binary-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./binary-converter.component').then((m) => m.BinaryConverterComponent),
};

export const BINARY_CONVERTER_FEATURE: FeatureEntry = {
  definition: BINARY_CONVERTER_DEFINITION,
  manifest: BINARY_CONVERTER_MANIFEST,
};
