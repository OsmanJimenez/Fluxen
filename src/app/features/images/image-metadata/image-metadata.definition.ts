import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_METADATA_DEFINITION: ToolDefinition = {
  "id": "image-metadata",
  "name": "Imagen Metadata",
  "shortDescription": "Imagen Metadata: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Imagen Metadata: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "image-metadata",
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
    "metadata",
    "image metadata",
    "images"
  ]
};

export const IMAGE_METADATA_MANIFEST: FeatureManifest = {
  id: 'image-metadata',
  title: "Imagen Metadata",
  shortDescription: "Imagen Metadata: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-metadata',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-metadata.component').then((m) => m.ImageMetadataComponent),
};

export const IMAGE_METADATA_FEATURE: FeatureEntry = {
  definition: IMAGE_METADATA_DEFINITION,
  manifest: IMAGE_METADATA_MANIFEST,
};
