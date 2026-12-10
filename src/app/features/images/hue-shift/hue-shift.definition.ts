import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HUE_SHIFT_DEFINITION: ToolDefinition = {
  "id": "hue-shift",
  "name": "Hue Shift",
  "shortDescription": "Hue Shift: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Hue Shift: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "hue-shift",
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
      "key": "degrees",
      "label": "Rotación de tono (°)",
      "type": "range",
      "defaultValue": 90,
      "min": 0,
      "max": 360,
      "step": 5,
      "unit": "°"
    }
  ],
  "keywords": [
    "hue",
    "shift",
    "hue shift",
    "images"
  ]
};

export const HUE_SHIFT_MANIFEST: FeatureManifest = {
  id: 'hue-shift',
  title: "Hue Shift",
  shortDescription: "Hue Shift: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/hue-shift',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./hue-shift.component').then((m) => m.HueShiftComponent),
};

export const HUE_SHIFT_FEATURE: FeatureEntry = {
  definition: HUE_SHIFT_DEFINITION,
  manifest: HUE_SHIFT_MANIFEST,
};
