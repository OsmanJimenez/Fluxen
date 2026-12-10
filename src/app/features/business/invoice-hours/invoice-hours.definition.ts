import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const INVOICE_HOURS_DEFINITION: ToolDefinition = {
  "id": "invoice-hours",
  "name": "Timesheet a Factura",
  "shortDescription": "Timesheet a Factura: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Timesheet a Factura: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "invoice-hours",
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
    "hours",
    "timesheet to invoice",
    "business"
  ]
};

export const INVOICE_HOURS_MANIFEST: FeatureManifest = {
  id: 'invoice-hours',
  title: "Timesheet a Factura",
  shortDescription: "Timesheet a Factura: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/invoice-hours',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./invoice-hours.component').then((m) => m.InvoiceHoursComponent),
};

export const INVOICE_HOURS_FEATURE: FeatureEntry = {
  definition: INVOICE_HOURS_DEFINITION,
  manifest: INVOICE_HOURS_MANIFEST,
};
