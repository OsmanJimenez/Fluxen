import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PPTX_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "pptx-to-pdf",
  "name": "PowerPoint a PDF",
  "shortDescription": "Convierte presentaciones PPTX a diapositivas en formato PDF.",
  "description": "Convierte presentaciones PPTX a diapositivas en formato PDF.",
  "category": "office",
  "icon": "fx-office",
  "inputFormats": [
    "pptx"
  ],
  "acceptAttribute": ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 10,
  "engineId": "ooxml-pdf",
  "operationId": "pptx-to-pdf",
  "operationType": "convert",
  "fidelity": "structural",
  "qualityLossWarning": "Reconstrucción estructural local: conserva el orden y texto de cada diapositiva en 16:9; fondos, formas vectoriales, gráficos y animaciones no se replican visualmente.",
  "limitations": [
    "Solo admite formato .pptx (OpenXML)."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "powerpoint (pptx) a pdf",
    "powerpoint",
    "pptx",
    "diapositivas",
    "slides",
    "pdf",
    "office"
  ]
};

export const PPTX_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'pptx-to-pdf',
  title: "PowerPoint a PDF",
  shortDescription: "Convierte presentaciones PPTX a diapositivas en formato PDF.",
  category: 'office',
  experienceKind: 'transformer',
  route: 'tool/pptx-to-pdf',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pptx-to-pdf.component').then((m) => m.PptxToPdfComponent),
};

export const PPTX_TO_PDF_FEATURE: FeatureEntry = {
  definition: PPTX_TO_PDF_DEFINITION,
  manifest: PPTX_TO_PDF_MANIFEST,
};
