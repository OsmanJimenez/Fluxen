import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PHONE_MOCKUP_DEFINITION: ToolDefinition = {
  "id": "phone-mockup",
  "name": "Phone Mockup",
  "shortDescription": "Phone Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Phone Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "phone-mockup",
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
    "phone",
    "mockup",
    "phone mockup",
    "images"
  ]
};

export const PHONE_MOCKUP_MANIFEST: FeatureManifest = {
  id: 'phone-mockup',
  title: "Phone Mockup",
  shortDescription: "Phone Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/phone-mockup',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./phone-mockup.component').then((m) => m.PhoneMockupComponent),
};

export const PHONE_MOCKUP_FEATURE: FeatureEntry = {
  definition: PHONE_MOCKUP_DEFINITION,
  manifest: PHONE_MOCKUP_MANIFEST,
};
