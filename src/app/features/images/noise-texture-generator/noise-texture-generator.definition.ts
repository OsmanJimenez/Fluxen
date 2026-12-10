import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NOISE_TEXTURE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "noise-texture-generator",
  "name": "Noise Texture Generador",
  "shortDescription": "Noise Texture Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Noise Texture Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "noise-texture-generator",
  "operationType": "generate",
  "fidelity": "lossy",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "noise",
    "texture",
    "generator",
    "noise texture generator",
    "images"
  ]
};

export const NOISE_TEXTURE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'noise-texture-generator',
  title: "Noise Texture Generador",
  shortDescription: "Noise Texture Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'generator',
  route: 'tool/noise-texture-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./noise-texture-generator.component').then((m) => m.NoiseTextureGeneratorComponent),
};

export const NOISE_TEXTURE_GENERATOR_FEATURE: FeatureEntry = {
  definition: NOISE_TEXTURE_GENERATOR_DEFINITION,
  manifest: NOISE_TEXTURE_GENERATOR_MANIFEST,
};
