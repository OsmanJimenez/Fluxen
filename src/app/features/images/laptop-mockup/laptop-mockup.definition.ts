import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LAPTOP_MOCKUP_DEFINITION: ToolDefinition = {
  "id": "laptop-mockup",
  "name": "Laptop Mockup",
  "shortDescription": "Laptop Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Laptop Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "laptop-mockup",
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
    "laptop",
    "mockup",
    "laptop mockup",
    "images"
  ]
};

export const LAPTOP_MOCKUP_MANIFEST: FeatureManifest = {
  id: 'laptop-mockup',
  title: "Laptop Mockup",
  shortDescription: "Laptop Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/laptop-mockup',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./laptop-mockup.component').then((m) => m.LaptopMockupComponent),
};

export const LAPTOP_MOCKUP_FEATURE: FeatureEntry = {
  definition: LAPTOP_MOCKUP_DEFINITION,
  manifest: LAPTOP_MOCKUP_MANIFEST,
};
