import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SPRITE_SHEET_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "sprite-sheet-generator",
  "name": "Sprite Sheet Generador",
  "shortDescription": "Sprite Sheet Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Sprite Sheet Generador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "sprite-sheet-generator",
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
  "parameters": [],
  "keywords": [
    "sprite",
    "sheet",
    "generator",
    "sprite sheet generator",
    "images"
  ]
};

export const SPRITE_SHEET_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'sprite-sheet-generator',
  title: "Sprite Sheet Generador",
  shortDescription: "Sprite Sheet Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/sprite-sheet-generator',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sprite-sheet-generator.component').then((m) => m.SpriteSheetGeneratorComponent),
};

export const SPRITE_SHEET_GENERATOR_FEATURE: FeatureEntry = {
  definition: SPRITE_SHEET_GENERATOR_DEFINITION,
  manifest: SPRITE_SHEET_GENERATOR_MANIFEST,
};
