import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WIFI_QR_DEFINITION: ToolDefinition = {
  "id": "wifi-qr",
  "name": "Código QR Wi-Fi",
  "shortDescription": "Permite conectar invitados a tu red Wi-Fi escaneando un código QR.",
  "description": "Permite conectar invitados a tu red Wi-Fi escaneando un código QR.",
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
  "operationId": "wifi-qr",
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
    "wifi",
    "qr",
    "wi-fi qr code",
    "utilities"
  ]
};

export const WIFI_QR_MANIFEST: FeatureManifest = {
  id: 'wifi-qr',
  title: "Código QR Wi-Fi",
  shortDescription: "Permite conectar invitados a tu red Wi-Fi escaneando un código QR.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/wifi-qr',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./wifi-qr.component').then((m) => m.WifiQrComponent),
};

export const WIFI_QR_FEATURE: FeatureEntry = {
  definition: WIFI_QR_DEFINITION,
  manifest: WIFI_QR_MANIFEST,
};
