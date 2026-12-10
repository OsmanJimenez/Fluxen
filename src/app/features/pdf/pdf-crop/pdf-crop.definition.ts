import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_CROP_DEFINITION: ToolDefinition = {
  "id": "pdf-crop",
  "name": "Recortar PDF",
  "shortDescription": "Recortar PDF: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "Recortar PDF: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-crop",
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
  "parameters": [
    {
      "key": "cropMarginPt",
      "label": "Recorte por borde (pt)",
      "type": "range",
      "defaultValue": 36,
      "min": 6,
      "max": 120,
      "step": 6,
      "unit": "pt"
    }
  ],
  "keywords": [
    "pdf",
    "crop",
    "crop pdf",
    "pdf"
  ]
};

export const PDF_CROP_MANIFEST: FeatureManifest = {
  id: 'pdf-crop',
  title: "Recortar PDF",
  shortDescription: "Recortar PDF: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-crop',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-crop.component').then((m) => m.PdfCropComponent),
};

export const PDF_CROP_FEATURE: FeatureEntry = {
  definition: PDF_CROP_DEFINITION,
  manifest: PDF_CROP_MANIFEST,
};
