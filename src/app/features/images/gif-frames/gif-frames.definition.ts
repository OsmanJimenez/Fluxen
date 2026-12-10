import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GIF_FRAMES_DEFINITION: ToolDefinition = {
  "id": "gif-frames",
  "name": "GIF Fotograma Extractor",
  "shortDescription": "GIF Fotograma Extractor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "GIF Fotograma Extractor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "gif-frames",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "La extracción de fotogramas de GIF animado requiere un demuxer GIF dedicado no instalado en este bundle."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "gif",
    "frames",
    "gif frame extractor",
    "images"
  ]
};

export const GIF_FRAMES_MANIFEST: FeatureManifest = {
  id: 'gif-frames',
  title: "GIF Fotograma Extractor",
  shortDescription: "GIF Fotograma Extractor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/gif-frames',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./gif-frames.component').then((m) => m.GifFramesComponent),
};

export const GIF_FRAMES_FEATURE: FeatureEntry = {
  definition: GIF_FRAMES_DEFINITION,
  manifest: GIF_FRAMES_MANIFEST,
};
