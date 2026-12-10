import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CODE_POINT_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "code-point-converter",
  "name": "Text ⇄ Unicode Code Points",
  "shortDescription": "Text Text ⇄ Unicode Code Points U+0041 notation for every character",
  "description": "Text Text ⇄ Unicode Code Points U+0041 notation for every character",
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
  "operationId": "code-point-converter",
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
    "code",
    "point",
    "converter",
    "text ⇄ unicode code points",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CODE_POINT_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'code-point-converter',
  title: "Text ⇄ Unicode Code Points",
  shortDescription: "Text Text ⇄ Unicode Code Points U+0041 notation for every character",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/code-point-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./code-point-converter.component').then((m) => m.CodePointConverterComponent),
};

export const CODE_POINT_CONVERTER_FEATURE: FeatureEntry = {
  definition: CODE_POINT_CONVERTER_DEFINITION,
  manifest: CODE_POINT_CONVERTER_MANIFEST,
};
