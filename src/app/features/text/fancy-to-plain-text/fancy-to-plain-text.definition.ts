import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FANCY_TO_PLAIN_TEXT_DEFINITION: ToolDefinition = {
  "id": "fancy-to-plain-text",
  "name": "Fancy Text to Plain Text",
  "shortDescription": "Text Fancy Text to Plain Text Turn Unicode-styled text back into normal letters",
  "description": "Text Fancy Text to Plain Text Turn Unicode-styled text back into normal letters",
  "category": "text",
  "icon": "fx-text",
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
  "operationId": "fancy-to-plain-text",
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
    "fancy",
    "to",
    "plain",
    "text",
    "fancy text to plain text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const FANCY_TO_PLAIN_TEXT_MANIFEST: FeatureManifest = {
  id: 'fancy-to-plain-text',
  title: "Fancy Text to Plain Text",
  shortDescription: "Text Fancy Text to Plain Text Turn Unicode-styled text back into normal letters",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/fancy-to-plain-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./fancy-to-plain-text.component').then((m) => m.FancyToPlainTextComponent),
};

export const FANCY_TO_PLAIN_TEXT_FEATURE: FeatureEntry = {
  definition: FANCY_TO_PLAIN_TEXT_DEFINITION,
  manifest: FANCY_TO_PLAIN_TEXT_MANIFEST,
};
