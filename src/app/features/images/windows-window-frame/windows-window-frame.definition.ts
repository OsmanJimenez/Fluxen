import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WINDOWS_WINDOW_FRAME_DEFINITION: ToolDefinition = {
  "id": "windows-window-frame",
  "name": "Windows Window Fotograma",
  "shortDescription": "Windows Window Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Windows Window Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "windows-window-frame",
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
    "windows",
    "window",
    "frame",
    "windows window frame",
    "images"
  ]
};

export const WINDOWS_WINDOW_FRAME_MANIFEST: FeatureManifest = {
  id: 'windows-window-frame',
  title: "Windows Window Fotograma",
  shortDescription: "Windows Window Fotograma: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/windows-window-frame',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./windows-window-frame.component').then((m) => m.WindowsWindowFrameComponent),
};

export const WINDOWS_WINDOW_FRAME_FEATURE: FeatureEntry = {
  definition: WINDOWS_WINDOW_FRAME_DEFINITION,
  manifest: WINDOWS_WINDOW_FRAME_MANIFEST,
};
