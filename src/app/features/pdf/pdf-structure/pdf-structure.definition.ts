import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_STRUCTURE_DEFINITION: ToolDefinition = {
  "id": "pdf-structure",
  "name": "PDF Structure Inspector",
  "shortDescription": "PDF Structure Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Structure Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-structure",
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
    "structure",
    "pdf structure inspector",
    "pdf"
  ]
};

export const PDF_STRUCTURE_MANIFEST: FeatureManifest = {
  id: 'pdf-structure',
  title: "PDF Structure Inspector",
  shortDescription: "PDF Structure Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-structure',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-structure.component').then((m) => m.PdfStructureComponent),
};

export const PDF_STRUCTURE_FEATURE: FeatureEntry = {
  definition: PDF_STRUCTURE_DEFINITION,
  manifest: PDF_STRUCTURE_MANIFEST,
};
