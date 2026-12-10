import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UPC_BARCODE_DEFINITION: ToolDefinition = {
  "id": "upc-barcode",
  "name": "Código de barras UPC-A",
  "shortDescription": "Genera códigos de barras UPC-A estándar con verificación automática.",
  "description": "Genera códigos de barras UPC-A estándar con verificación automática.",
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
  "operationId": "upc-barcode",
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
    "upc",
    "barcode",
    "upc-a barcode",
    "utilities"
  ]
};

export const UPC_BARCODE_MANIFEST: FeatureManifest = {
  id: 'upc-barcode',
  title: "Código de barras UPC-A",
  shortDescription: "Genera códigos de barras UPC-A estándar con verificación automática.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/upc-barcode',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./upc-barcode.component').then((m) => m.UpcBarcodeComponent),
};

export const UPC_BARCODE_FEATURE: FeatureEntry = {
  definition: UPC_BARCODE_DEFINITION,
  manifest: UPC_BARCODE_MANIFEST,
};
