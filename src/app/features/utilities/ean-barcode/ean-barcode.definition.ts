import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EAN_BARCODE_DEFINITION: ToolDefinition = {
  "id": "ean-barcode",
  "name": "EAN-13 Barcode",
  "shortDescription": "EAN-13 Barcode Retail product barcodes with automatic check digit",
  "description": "EAN-13 Barcode Retail product barcodes with automatic check digit",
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
  "operationId": "ean-barcode",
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
    "ean",
    "barcode",
    "ean-13 barcode",
    "utilities"
  ]
};

export const EAN_BARCODE_MANIFEST: FeatureManifest = {
  id: 'ean-barcode',
  title: "EAN-13 Barcode",
  shortDescription: "EAN-13 Barcode Retail product barcodes with automatic check digit",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/ean-barcode',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ean-barcode.component').then((m) => m.EanBarcodeComponent),
};

export const EAN_BARCODE_FEATURE: FeatureEntry = {
  definition: EAN_BARCODE_DEFINITION,
  manifest: EAN_BARCODE_MANIFEST,
};
