import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_CHANGE_PASSWORD_DEFINITION: ToolDefinition = {
  "id": "pdf-change-password",
  "name": "Change PDF Password",
  "shortDescription": "PDF Change PDF Password Replace the password or permissions of a protected PDF",
  "description": "PDF Change PDF Password Replace the password or permissions of a protected PDF",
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
  "operationId": "pdf-change-password",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Modificar contraseñas de PDF requiere soporte nativo de cifrado PDF (qpdf WASM)."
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
    "change",
    "password",
    "change pdf password",
    "pdf"
  ]
};

export const PDF_CHANGE_PASSWORD_MANIFEST: FeatureManifest = {
  id: 'pdf-change-password',
  title: "Change PDF Password",
  shortDescription: "PDF Change PDF Password Replace the password or permissions of a protected PDF",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-change-password',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-change-password.component').then((m) => m.PdfChangePasswordComponent),
};

export const PDF_CHANGE_PASSWORD_FEATURE: FeatureEntry = {
  definition: PDF_CHANGE_PASSWORD_DEFINITION,
  manifest: PDF_CHANGE_PASSWORD_MANIFEST,
};
