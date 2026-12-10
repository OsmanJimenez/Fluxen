import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "html-to-pdf",
  "name": "HTML a PDF",
  "shortDescription": "HTML a PDF: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "HTML a PDF: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "pdf-lib",
  "operationId": "html-to-pdf",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "html",
    "to",
    "pdf",
    "html to pdf",
    "pdf"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const HTML_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'html-to-pdf',
  title: "HTML a PDF",
  shortDescription: "HTML a PDF: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/html-to-pdf',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./html-to-pdf.component').then((m) => m.HtmlToPdfComponent),
};

export const HTML_TO_PDF_FEATURE: FeatureEntry = {
  definition: HTML_TO_PDF_DEFINITION,
  manifest: HTML_TO_PDF_MANIFEST,
};
