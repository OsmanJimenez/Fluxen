import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "markdown-to-pdf",
  "name": "Markdown to PDF",
  "shortDescription": "Markdown Markdown to PDF Print Markdown as a styled PDF (any language)",
  "description": "Markdown Markdown to PDF Print Markdown as a styled PDF (any language)",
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
  "operationId": "markdown-to-pdf",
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
    "markdown",
    "to",
    "pdf",
    "markdown to pdf",
    "pdf"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'markdown-to-pdf',
  title: "Markdown to PDF",
  shortDescription: "Markdown Markdown to PDF Print Markdown as a styled PDF (any language)",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/markdown-to-pdf',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-to-pdf.component').then((m) => m.MarkdownToPdfComponent),
};

export const MARKDOWN_TO_PDF_FEATURE: FeatureEntry = {
  definition: MARKDOWN_TO_PDF_DEFINITION,
  manifest: MARKDOWN_TO_PDF_MANIFEST,
};
