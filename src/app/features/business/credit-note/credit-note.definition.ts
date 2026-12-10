import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CREDIT_NOTE_DEFINITION: ToolDefinition = {
  "id": "credit-note",
  "name": "Credit Note",
  "shortDescription": "Credit Note: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Credit Note: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "credit-note",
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
    "credit",
    "note",
    "credit note",
    "business"
  ]
};

export const CREDIT_NOTE_MANIFEST: FeatureManifest = {
  id: 'credit-note',
  title: "Credit Note",
  shortDescription: "Credit Note: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/credit-note',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./credit-note.component').then((m) => m.CreditNoteComponent),
};

export const CREDIT_NOTE_FEATURE: FeatureEntry = {
  definition: CREDIT_NOTE_DEFINITION,
  manifest: CREDIT_NOTE_MANIFEST,
};
