import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COLOR_EXTRACTOR_DEFINITION: ToolDefinition = {
  "id": "color-extractor",
  "name": "Extractor de colores",
  "shortDescription": "Obtiene la paleta dominante real a partir de los píxeles de una imagen.",
  "description": "Obtiene la paleta dominante real a partir de los píxeles de una imagen.",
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
  "operationId": "color-extractor",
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
    "color",
    "extractor",
    "color extractor",
    "images"
  ]
};

export const COLOR_EXTRACTOR_MANIFEST: FeatureManifest = {
  id: 'color-extractor',
  title: "Extractor de colores",
  shortDescription: "Obtiene la paleta dominante real a partir de los píxeles de una imagen.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/color-extractor',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./color-extractor.component').then((m) => m.ColorExtractorComponent),
};

export const COLOR_EXTRACTOR_FEATURE: FeatureEntry = {
  definition: COLOR_EXTRACTOR_DEFINITION,
  manifest: COLOR_EXTRACTOR_MANIFEST,
};
