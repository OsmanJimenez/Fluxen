import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PACKING_SLIP_DEFINITION: ToolDefinition = {
  "id": "packing-slip",
  "name": "Packing Slip",
  "shortDescription": "Packing Slip: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Packing Slip: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "packing-slip",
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
    "packing",
    "slip",
    "packing slip",
    "business"
  ]
};

export const PACKING_SLIP_MANIFEST: FeatureManifest = {
  id: 'packing-slip',
  title: "Packing Slip",
  shortDescription: "Packing Slip: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/packing-slip',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./packing-slip.component').then((m) => m.PackingSlipComponent),
};

export const PACKING_SLIP_FEATURE: FeatureEntry = {
  definition: PACKING_SLIP_DEFINITION,
  manifest: PACKING_SLIP_MANIFEST,
};
