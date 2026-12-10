import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MEME_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "meme-generator",
  "name": "Generador de memes",
  "shortDescription": "Añade texto superior e inferior clásico sobre cualquier imagen.",
  "description": "Añade texto superior e inferior clásico sobre cualquier imagen.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "file-workspace",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "meme-generator",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [
    {
      "key": "text",
      "label": "Texto superior del meme",
      "type": "text",
      "defaultValue": "CUANDO PROCESAS 100% LOCAL"
    }
  ],
  "keywords": [
    "meme",
    "generator",
    "meme generator",
    "images"
  ]
};

export const MEME_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'meme-generator',
  title: "Generador de memes",
  shortDescription: "Añade texto superior e inferior clásico sobre cualquier imagen.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/meme-generator',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./meme-generator.component').then((m) => m.MemeGeneratorComponent),
};

export const MEME_GENERATOR_FEATURE: FeatureEntry = {
  definition: MEME_GENERATOR_DEFINITION,
  manifest: MEME_GENERATOR_MANIFEST,
};
