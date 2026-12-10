import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PHOTO_TO_SKETCH_DEFINITION: ToolDefinition = {
  "id": "photo-to-sketch",
  "name": "Foto a Pencil Sketch",
  "shortDescription": "Foto a Pencil Sketch: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Foto a Pencil Sketch: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "photo-to-sketch",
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
    "photo",
    "to",
    "sketch",
    "photo to pencil sketch",
    "images"
  ]
};

export const PHOTO_TO_SKETCH_MANIFEST: FeatureManifest = {
  id: 'photo-to-sketch',
  title: "Foto a Pencil Sketch",
  shortDescription: "Foto a Pencil Sketch: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/photo-to-sketch',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./photo-to-sketch.component').then((m) => m.PhotoToSketchComponent),
};

export const PHOTO_TO_SKETCH_FEATURE: FeatureEntry = {
  definition: PHOTO_TO_SKETCH_DEFINITION,
  manifest: PHOTO_TO_SKETCH_MANIFEST,
};
