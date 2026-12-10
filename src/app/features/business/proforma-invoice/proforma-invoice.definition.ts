import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PROFORMA_INVOICE_DEFINITION: ToolDefinition = {
  "id": "proforma-invoice",
  "name": "Proforma Factura",
  "shortDescription": "Proforma Factura: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Proforma Factura: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "proforma-invoice",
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
    "proforma",
    "invoice",
    "proforma invoice",
    "business"
  ]
};

export const PROFORMA_INVOICE_MANIFEST: FeatureManifest = {
  id: 'proforma-invoice',
  title: "Proforma Factura",
  shortDescription: "Proforma Factura: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/proforma-invoice',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./proforma-invoice.component').then((m) => m.ProformaInvoiceComponent),
};

export const PROFORMA_INVOICE_FEATURE: FeatureEntry = {
  definition: PROFORMA_INVOICE_DEFINITION,
  manifest: PROFORMA_INVOICE_MANIFEST,
};
