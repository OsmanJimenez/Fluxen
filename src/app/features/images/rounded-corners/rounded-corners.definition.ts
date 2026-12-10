import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ROUNDED_CORNERS_DEFINITION: ToolDefinition = {
  "id": "rounded-corners",
  "name": "Rounded Corners",
  "shortDescription": "Rounded Corners: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Rounded Corners: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "rounded-corners",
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
  "parameters": [
    {
      "key": "radius",
      "label": "Radio de esquinas (px)",
      "type": "range",
      "defaultValue": 32,
      "min": 4,
      "max": 180,
      "step": 4,
      "unit": "px"
    }
  ],
  "keywords": [
    "rounded",
    "corners",
    "rounded corners",
    "images"
  ]
};

export const ROUNDED_CORNERS_MANIFEST: FeatureManifest = {
  id: 'rounded-corners',
  title: "Rounded Corners",
  shortDescription: "Rounded Corners: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/rounded-corners',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./rounded-corners.component').then((m) => m.RoundedCornersComponent),
};

export const ROUNDED_CORNERS_FEATURE: FeatureEntry = {
  definition: ROUNDED_CORNERS_DEFINITION,
  manifest: ROUNDED_CORNERS_MANIFEST,
};
