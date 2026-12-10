import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MACOS_WINDOW_FRAME_DEFINITION: ToolDefinition = {
  "id": "macos-window-frame",
  "name": "macOS Window Fotograma",
  "shortDescription": "macOS Window Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "macOS Window Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "macos-window-frame",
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
    "macos",
    "window",
    "frame",
    "macos window frame",
    "images"
  ]
};

export const MACOS_WINDOW_FRAME_MANIFEST: FeatureManifest = {
  id: 'macos-window-frame',
  title: "macOS Window Fotograma",
  shortDescription: "macOS Window Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/macos-window-frame',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./macos-window-frame.component').then((m) => m.MacosWindowFrameComponent),
};

export const MACOS_WINDOW_FRAME_FEATURE: FeatureEntry = {
  definition: MACOS_WINDOW_FRAME_DEFINITION,
  manifest: MACOS_WINDOW_FRAME_MANIFEST,
};
