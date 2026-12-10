import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EDGE_DETECTION_DEFINITION: ToolDefinition = {
  "id": "edge-detection",
  "name": "Edge Detection",
  "shortDescription": "Edge Detection: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Edge Detection: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "edge-detection",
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
    "edge",
    "detection",
    "edge detection",
    "images"
  ]
};

export const EDGE_DETECTION_MANIFEST: FeatureManifest = {
  id: 'edge-detection',
  title: "Edge Detection",
  shortDescription: "Edge Detection: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/edge-detection',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./edge-detection.component').then((m) => m.EdgeDetectionComponent),
};

export const EDGE_DETECTION_FEATURE: FeatureEntry = {
  definition: EDGE_DETECTION_DEFINITION,
  manifest: EDGE_DETECTION_MANIFEST,
};
