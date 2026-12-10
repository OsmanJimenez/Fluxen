import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RECEIPT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "receipt-generator",
  "name": "Recibo Generador",
  "shortDescription": "Recibo Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Recibo Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "category": "business",
  "icon": "fx-business",
  "archetype": "business-doc",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "business-doc",
  "operationId": "receipt-generator",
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
    "receipt",
    "generator",
    "receipt generator",
    "business"
  ]
};

export const RECEIPT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'receipt-generator',
  title: "Recibo Generador",
  shortDescription: "Recibo Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/receipt-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./receipt-generator.component').then((m) => m.ReceiptGeneratorComponent),
};

export const RECEIPT_GENERATOR_FEATURE: FeatureEntry = {
  definition: RECEIPT_GENERATOR_DEFINITION,
  manifest: RECEIPT_GENERATOR_MANIFEST,
};
