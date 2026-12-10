import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_COLOR_SPACE_DEFINITION: ToolDefinition = {
  "id": "pdf-color-space",
  "name": "PDF Color Space Inspector",
  "shortDescription": "PDF Color Space Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Color Space Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-color-space",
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
    "color",
    "space",
    "pdf color space inspector",
    "pdf"
  ]
};

export const PDF_COLOR_SPACE_MANIFEST: FeatureManifest = {
  id: 'pdf-color-space',
  title: "PDF Color Space Inspector",
  shortDescription: "PDF Color Space Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-color-space',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-color-space.component').then((m) => m.PdfColorSpaceComponent),
};

export const PDF_COLOR_SPACE_FEATURE: FeatureEntry = {
  definition: PDF_COLOR_SPACE_DEFINITION,
  manifest: PDF_COLOR_SPACE_MANIFEST,
};
