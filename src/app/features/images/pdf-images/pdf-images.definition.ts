import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_IMAGES_DEFINITION: ToolDefinition = {
  "id": "pdf-images",
  "name": "Extraer PDF Imágenes",
  "shortDescription": "Extraer PDF Imágenes: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Extraer PDF Imágenes: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "pdf-images",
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
    "pdf",
    "images",
    "extract pdf images",
    "images"
  ]
};

export const PDF_IMAGES_MANIFEST: FeatureManifest = {
  id: 'pdf-images',
  title: "Extraer PDF Imágenes",
  shortDescription: "Extraer PDF Imágenes: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/pdf-images',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-images.component').then((m) => m.PdfImagesComponent),
};

export const PDF_IMAGES_FEATURE: FeatureEntry = {
  definition: PDF_IMAGES_DEFINITION,
  manifest: PDF_IMAGES_MANIFEST,
};
