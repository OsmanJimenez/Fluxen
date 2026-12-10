import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_PROTECT_DEFINITION: ToolDefinition = {
  "id": "pdf-protect",
  "name": "Proteger PDF con contraseña",
  "shortDescription": "Cifrado PDF con contraseña (requiere motor nativo externo; estado documentado).",
  "description": "Cifrado PDF con contraseña (requiere motor nativo externo; estado documentado).",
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
  "operationId": "pdf-protect",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "El cifrado estándar AES-256 de PDF requiere un motor WASM dedicado (qpdf) no empaquetado. Usa «Encrypt File» para cifrado local real AES-256-GCM."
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
    "protect",
    "protect pdf",
    "pdf"
  ]
};

export const PDF_PROTECT_MANIFEST: FeatureManifest = {
  id: 'pdf-protect',
  title: "Proteger PDF con contraseña",
  shortDescription: "Cifrado PDF con contraseña (requiere motor nativo externo; estado documentado).",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-protect',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-protect.component').then((m) => m.PdfProtectComponent),
};

export const PDF_PROTECT_FEATURE: FeatureEntry = {
  definition: PDF_PROTECT_DEFINITION,
  manifest: PDF_PROTECT_MANIFEST,
};
