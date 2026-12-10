import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const QR_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "qr-generator",
  "name": "Generador de códigos QR",
  "shortDescription": "Crea códigos QR vectoriales SVG con corrección de errores y color propio.",
  "description": "Crea códigos QR vectoriales SVG con corrección de errores y color propio.",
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
  "operationId": "qr-generator",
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
    "qr",
    "generator",
    "qr code generator",
    "utilities"
  ]
};

export const QR_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'qr-generator',
  title: "Generador de códigos QR",
  shortDescription: "Crea códigos QR vectoriales SVG con corrección de errores y color propio.",
  category: 'utilities',
  experienceKind: 'generator',
  route: 'tool/qr-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./qr-generator.component').then((m) => m.QrGeneratorComponent),
};

export const QR_GENERATOR_FEATURE: FeatureEntry = {
  definition: QR_GENERATOR_DEFINITION,
  manifest: QR_GENERATOR_MANIFEST,
};
