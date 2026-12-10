import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VCARD_QR_DEFINITION: ToolDefinition = {
  "id": "vcard-qr",
  "name": "Código QR de contacto (vCard)",
  "shortDescription": "Genera una tarjeta de presentación vCard 3.0 escaneable.",
  "description": "Genera una tarjeta de presentación vCard 3.0 escaneable.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "barcode",
  "operationId": "vcard-qr",
  "operationType": "generate",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "vcard",
    "qr",
    "contact qr code (vcard)",
    "utilities"
  ]
};

export const VCARD_QR_MANIFEST: FeatureManifest = {
  id: 'vcard-qr',
  title: "Código QR de contacto (vCard)",
  shortDescription: "Genera una tarjeta de presentación vCard 3.0 escaneable.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/vcard-qr',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./vcard-qr.component').then((m) => m.VcardQrComponent),
};

export const VCARD_QR_FEATURE: FeatureEntry = {
  definition: VCARD_QR_DEFINITION,
  manifest: VCARD_QR_MANIFEST,
};
