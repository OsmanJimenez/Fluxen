import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_UNLOCK_DEFINITION: ToolDefinition = {
  "id": "pdf-unlock",
  "name": "Desbloquear PDF",
  "shortDescription": "Eliminación de contraseña PDF (requiere motor nativo externo; estado documentado).",
  "description": "Eliminación de contraseña PDF (requiere motor nativo externo; estado documentado).",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdf-lib",
  "operationId": "pdf-unlock",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "El descifrado de PDF protegidos con contraseña requiere un motor WASM dedicado (qpdf) no empaquetado."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "pdf",
    "unlock",
    "pdf unlock",
    "pdf"
  ]
};

export const PDF_UNLOCK_MANIFEST: FeatureManifest = {
  id: 'pdf-unlock',
  title: "Desbloquear PDF",
  shortDescription: "Eliminación de contraseña PDF (requiere motor nativo externo; estado documentado).",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-unlock',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-unlock.component').then((m) => m.PdfUnlockComponent),
};

export const PDF_UNLOCK_FEATURE: FeatureEntry = {
  definition: PDF_UNLOCK_DEFINITION,
  manifest: PDF_UNLOCK_MANIFEST,
};
