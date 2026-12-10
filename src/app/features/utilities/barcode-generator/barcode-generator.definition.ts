import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BARCODE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "barcode-generator",
  "name": "Barcode Generator",
  "shortDescription": "Barcode Generator Code 128, EAN-13, UPC-A, EAN-8 and Code 39",
  "description": "Barcode Generator Code 128, EAN-13, UPC-A, EAN-8 and Code 39",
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
  "operationId": "barcode-generator",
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
    "barcode",
    "generator",
    "barcode generator",
    "utilities"
  ]
};

export const BARCODE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'barcode-generator',
  title: "Barcode Generator",
  shortDescription: "Barcode Generator Code 128, EAN-13, UPC-A, EAN-8 and Code 39",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/barcode-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./barcode-generator.component').then((m) => m.BarcodeGeneratorComponent),
};

export const BARCODE_GENERATOR_FEATURE: FeatureEntry = {
  definition: BARCODE_GENERATOR_DEFINITION,
  manifest: BARCODE_GENERATOR_MANIFEST,
};
