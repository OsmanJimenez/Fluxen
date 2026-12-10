import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_FILTERS_DEFINITION: ToolDefinition = {
  "id": "image-filters",
  "name": "Image Filters",
  "shortDescription": "Image Image Filters Apply film looks like Noir, Warm and Matte",
  "description": "Image Image Filters Apply film looks like Noir, Warm and Matte",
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
  "operationId": "image-filters",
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
    "image",
    "filters",
    "image filters",
    "images"
  ]
};

export const IMAGE_FILTERS_MANIFEST: FeatureManifest = {
  id: 'image-filters',
  title: "Image Filters",
  shortDescription: "Image Image Filters Apply film looks like Noir, Warm and Matte",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-filters',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-filters.component').then((m) => m.ImageFiltersComponent),
};

export const IMAGE_FILTERS_FEATURE: FeatureEntry = {
  definition: IMAGE_FILTERS_DEFINITION,
  manifest: IMAGE_FILTERS_MANIFEST,
};
