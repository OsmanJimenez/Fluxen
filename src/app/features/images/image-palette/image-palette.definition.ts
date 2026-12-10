import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_PALETTE_DEFINITION: ToolDefinition = {
  "id": "image-palette",
  "name": "Paleta from Imagen",
  "shortDescription": "Paleta from Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Paleta from Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-palette",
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
    "palette",
    "palette from image",
    "images"
  ]
};

export const IMAGE_PALETTE_MANIFEST: FeatureManifest = {
  id: 'image-palette',
  title: "Paleta from Imagen",
  shortDescription: "Paleta from Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-palette',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-palette.component').then((m) => m.ImagePaletteComponent),
};

export const IMAGE_PALETTE_FEATURE: FeatureEntry = {
  definition: IMAGE_PALETTE_DEFINITION,
  manifest: IMAGE_PALETTE_MANIFEST,
};
