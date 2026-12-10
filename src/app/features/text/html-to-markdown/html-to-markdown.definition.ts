import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_TO_MARKDOWN_DEFINITION: ToolDefinition = {
  "id": "html-to-markdown",
  "name": "HTML a Markdown",
  "shortDescription": "HTML a Markdown: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "HTML a Markdown: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "category": "text",
  "icon": "fx-text",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "html-to-markdown",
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
    "markdown",
    "html to markdown",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const HTML_TO_MARKDOWN_MANIFEST: FeatureManifest = {
  id: 'html-to-markdown',
  title: "HTML a Markdown",
  shortDescription: "HTML a Markdown: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/html-to-markdown',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./html-to-markdown.component').then((m) => m.HtmlToMarkdownComponent),
};

export const HTML_TO_MARKDOWN_FEATURE: FeatureEntry = {
  definition: HTML_TO_MARKDOWN_DEFINITION,
  manifest: HTML_TO_MARKDOWN_MANIFEST,
};
