import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BOLD_TEXT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "bold-text-generator",
  "name": "Bold Text Generator",
  "shortDescription": "Bold Text Generator 𝐁𝐨𝐥𝐝 Unicode text for posts and bios",
  "description": "Bold Text Generator 𝐁𝐨𝐥𝐝 Unicode text for posts and bios",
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
  "operationId": "bold-text-generator",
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
    "bold",
    "text",
    "generator",
    "bold text generator",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const BOLD_TEXT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'bold-text-generator',
  title: "Bold Text Generator",
  shortDescription: "Bold Text Generator 𝐁𝐨𝐥𝐝 Unicode text for posts and bios",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/bold-text-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./bold-text-generator.component').then((m) => m.BoldTextGeneratorComponent),
};

export const BOLD_TEXT_GENERATOR_FEATURE: FeatureEntry = {
  definition: BOLD_TEXT_GENERATOR_DEFINITION,
  manifest: BOLD_TEXT_GENERATOR_MANIFEST,
};
