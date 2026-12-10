import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BILL_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "bill-generator",
  "name": "Simple Bill Generador",
  "shortDescription": "Simple Bill Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Simple Bill Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "bill-generator",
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
    "bill",
    "generator",
    "simple bill generator",
    "business"
  ]
};

export const BILL_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'bill-generator',
  title: "Simple Bill Generador",
  shortDescription: "Simple Bill Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/bill-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./bill-generator.component').then((m) => m.BillGeneratorComponent),
};

export const BILL_GENERATOR_FEATURE: FeatureEntry = {
  definition: BILL_GENERATOR_DEFINITION,
  manifest: BILL_GENERATOR_MANIFEST,
};
