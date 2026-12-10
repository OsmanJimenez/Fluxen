import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CURSIVE_TEXT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "cursive-text-generator",
  "name": "Cursive Text Generator",
  "shortDescription": "Cursive Text Generator 𝒮𝒸𝓇𝒾𝓅𝓉 and cursive Unicode letters",
  "description": "Cursive Text Generator 𝒮𝒸𝓇𝒾𝓅𝓉 and cursive Unicode letters",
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
  "operationId": "cursive-text-generator",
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
    "cursive",
    "text",
    "generator",
    "cursive text generator",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CURSIVE_TEXT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'cursive-text-generator',
  title: "Cursive Text Generator",
  shortDescription: "Cursive Text Generator 𝒮𝒸𝓇𝒾𝓅𝓉 and cursive Unicode letters",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/cursive-text-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./cursive-text-generator.component').then((m) => m.CursiveTextGeneratorComponent),
};

export const CURSIVE_TEXT_GENERATOR_FEATURE: FeatureEntry = {
  definition: CURSIVE_TEXT_GENERATOR_DEFINITION,
  manifest: CURSIVE_TEXT_GENERATOR_MANIFEST,
};
