import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ITALIC_TEXT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "italic-text-generator",
  "name": "Cursiva Texto Generador",
  "shortDescription": "Cursiva Texto Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Cursiva Texto Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "italic-text-generator",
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
    "italic",
    "text",
    "generator",
    "italic text generator",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const ITALIC_TEXT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'italic-text-generator',
  title: "Cursiva Texto Generador",
  shortDescription: "Cursiva Texto Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/italic-text-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./italic-text-generator.component').then((m) => m.ItalicTextGeneratorComponent),
};

export const ITALIC_TEXT_GENERATOR_FEATURE: FeatureEntry = {
  definition: ITALIC_TEXT_GENERATOR_DEFINITION,
  manifest: ITALIC_TEXT_GENERATOR_MANIFEST,
};
