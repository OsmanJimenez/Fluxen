import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GAMMA_CORRECTION_DEFINITION: ToolDefinition = {
  "id": "gamma-correction",
  "name": "Gamma Correction",
  "shortDescription": "Gamma Correction: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Gamma Correction: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "gamma-correction",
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
      "key": "gamma",
      "label": "Valor Gamma",
      "type": "range",
      "defaultValue": 1.4,
      "min": 0.3,
      "max": 3,
      "step": 0.1
    }
  ],
  "keywords": [
    "gamma",
    "correction",
    "gamma correction",
    "images"
  ]
};

export const GAMMA_CORRECTION_MANIFEST: FeatureManifest = {
  id: 'gamma-correction',
  title: "Gamma Correction",
  shortDescription: "Gamma Correction: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/gamma-correction',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./gamma-correction.component').then((m) => m.GammaCorrectionComponent),
};

export const GAMMA_CORRECTION_FEATURE: FeatureEntry = {
  definition: GAMMA_CORRECTION_DEFINITION,
  manifest: GAMMA_CORRECTION_MANIFEST,
};
