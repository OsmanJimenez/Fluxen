import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_CLEANER_DEFINITION: ToolDefinition = {
  "id": "text-cleaner",
  "name": "Limpiador de texto",
  "shortDescription": "Elimina espacios sobrantes, líneas vacías y caracteres invisibles.",
  "description": "Elimina espacios sobrantes, líneas vacías y caracteres invisibles.",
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
  "operationId": "text-cleaner",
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
    "text",
    "cleaner",
    "text cleaner",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TEXT_CLEANER_MANIFEST: FeatureManifest = {
  id: 'text-cleaner',
  title: "Limpiador de texto",
  shortDescription: "Elimina espacios sobrantes, líneas vacías y caracteres invisibles.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/text-cleaner',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./text-cleaner.component').then((m) => m.TextCleanerComponent),
};

export const TEXT_CLEANER_FEATURE: FeatureEntry = {
  definition: TEXT_CLEANER_DEFINITION,
  manifest: TEXT_CLEANER_MANIFEST,
};
