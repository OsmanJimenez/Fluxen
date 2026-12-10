import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_TO_HTML_DEFINITION: ToolDefinition = {
  "id": "pdf-to-html",
  "name": "PDF a HTML",
  "shortDescription": "Convierte el contenido textual y estructural de un PDF en HTML limpio.",
  "description": "Convierte el contenido textual y estructural de un PDF en HTML limpio.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "html"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-to-html",
  "operationType": "transform",
  "fidelity": "structural",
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
    "to",
    "html",
    "pdf to html",
    "pdf"
  ]
};

export const PDF_TO_HTML_MANIFEST: FeatureManifest = {
  id: 'pdf-to-html',
  title: "PDF a HTML",
  shortDescription: "Convierte el contenido textual y estructural de un PDF en HTML limpio.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-to-html',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-to-html.component').then((m) => m.PdfToHtmlComponent),
};

export const PDF_TO_HTML_FEATURE: FeatureEntry = {
  definition: PDF_TO_HTML_DEFINITION,
  manifest: PDF_TO_HTML_MANIFEST,
};
