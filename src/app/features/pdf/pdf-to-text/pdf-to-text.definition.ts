import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_TO_TEXT_DEFINITION: ToolDefinition = {
  "id": "pdf-to-text",
  "name": "PDF a texto",
  "shortDescription": "Extrae la capa textual de un PDF conservando separación por páginas.",
  "description": "Extrae la capa textual de un PDF conservando separación por páginas.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "txt"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-to-text",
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
    "to",
    "text",
    "pdf to text",
    "pdf"
  ]
};

export const PDF_TO_TEXT_MANIFEST: FeatureManifest = {
  id: 'pdf-to-text',
  title: "PDF a texto",
  shortDescription: "Extrae la capa textual de un PDF conservando separación por páginas.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-to-text',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-to-text.component').then((m) => m.PdfToTextComponent),
};

export const PDF_TO_TEXT_FEATURE: FeatureEntry = {
  definition: PDF_TO_TEXT_DEFINITION,
  manifest: PDF_TO_TEXT_MANIFEST,
};
