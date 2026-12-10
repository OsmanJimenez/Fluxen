import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SIGNATURE_EXTRACTOR_DEFINITION: ToolDefinition = {
  "id": "signature-extractor",
  "name": "Signature Extractor",
  "shortDescription": "Signature Extractor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Signature Extractor: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "signature-extractor",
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
    "signature",
    "extractor",
    "signature extractor",
    "images"
  ]
};

export const SIGNATURE_EXTRACTOR_MANIFEST: FeatureManifest = {
  id: 'signature-extractor',
  title: "Signature Extractor",
  shortDescription: "Signature Extractor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/signature-extractor',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./signature-extractor.component').then((m) => m.SignatureExtractorComponent),
};

export const SIGNATURE_EXTRACTOR_FEATURE: FeatureEntry = {
  definition: SIGNATURE_EXTRACTOR_DEFINITION,
  manifest: SIGNATURE_EXTRACTOR_MANIFEST,
};
