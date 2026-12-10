import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_VERSION_DEFINITION: ToolDefinition = {
  "id": "pdf-version",
  "name": "PDF Version Verificador",
  "shortDescription": "PDF Version Verificador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Version Verificador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-version",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "pdf",
    "version",
    "pdf version checker",
    "pdf"
  ]
};

export const PDF_VERSION_MANIFEST: FeatureManifest = {
  id: 'pdf-version',
  title: "PDF Version Verificador",
  shortDescription: "PDF Version Verificador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-version',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-version.component').then((m) => m.PdfVersionComponent),
};

export const PDF_VERSION_FEATURE: FeatureEntry = {
  definition: PDF_VERSION_DEFINITION,
  manifest: PDF_VERSION_MANIFEST,
};
