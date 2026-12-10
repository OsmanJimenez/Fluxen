import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const INVOICE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "invoice-generator",
  "name": "Factura Generador",
  "shortDescription": "Factura Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Factura Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "invoice-generator",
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
    "invoice",
    "generator",
    "invoice generator",
    "business"
  ]
};

export const INVOICE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'invoice-generator',
  title: "Factura Generador",
  shortDescription: "Factura Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/invoice-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./invoice-generator.component').then((m) => m.InvoiceGeneratorComponent),
};

export const INVOICE_GENERATOR_FEATURE: FeatureEntry = {
  definition: INVOICE_GENERATOR_DEFINITION,
  manifest: INVOICE_GENERATOR_MANIFEST,
};
