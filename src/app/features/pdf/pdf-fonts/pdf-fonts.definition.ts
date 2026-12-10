import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_FONTS_DEFINITION: ToolDefinition = {
  "id": "pdf-fonts",
  "name": "PDF Font Inspector",
  "shortDescription": "PDF Font Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Font Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-fonts",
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
    "fonts",
    "pdf font inspector",
    "pdf"
  ]
};

export const PDF_FONTS_MANIFEST: FeatureManifest = {
  id: 'pdf-fonts',
  title: "PDF Font Inspector",
  shortDescription: "PDF Font Inspector: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-fonts',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-fonts.component').then((m) => m.PdfFontsComponent),
};

export const PDF_FONTS_FEATURE: FeatureEntry = {
  definition: PDF_FONTS_DEFINITION,
  manifest: PDF_FONTS_MANIFEST,
};
