import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const QR_SCANNER_DEFINITION: ToolDefinition = {
  "id": "qr-scanner",
  "name": "QR Code Scanner",
  "shortDescription": "Image QR Code Scanner Read QR codes from images, screenshots or your camera",
  "description": "Image QR Code Scanner Read QR codes from images, screenshots or your camera",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "recorder",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "media-capture",
  "operationId": "qr-scanner",
  "operationType": "record",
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
    "qr",
    "scanner",
    "qr code scanner",
    "utilities"
  ]
};

export const QR_SCANNER_MANIFEST: FeatureManifest = {
  id: 'qr-scanner',
  title: "QR Code Scanner",
  shortDescription: "Image QR Code Scanner Read QR codes from images, screenshots or your camera",
  category: 'utilities',
  experienceKind: 'capturer',
  route: 'tool/qr-scanner',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./qr-scanner.component').then((m) => m.QrScannerComponent),
};

export const QR_SCANNER_FEATURE: FeatureEntry = {
  definition: QR_SCANNER_DEFINITION,
  manifest: QR_SCANNER_MANIFEST,
};
