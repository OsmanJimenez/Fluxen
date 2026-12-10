import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_TO_HTML_DEFINITION: ToolDefinition = {
  "id": "markdown-to-html",
  "name": "Markdown a HTML",
  "shortDescription": "Markdown a HTML: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Markdown a HTML: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "markdown-to-html",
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
    "html",
    "markdown to html",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_TO_HTML_MANIFEST: FeatureManifest = {
  id: 'markdown-to-html',
  title: "Markdown a HTML",
  shortDescription: "Markdown a HTML: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-to-html',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-to-html.component').then((m) => m.MarkdownToHtmlComponent),
};

export const MARKDOWN_TO_HTML_FEATURE: FeatureEntry = {
  definition: MARKDOWN_TO_HTML_DEFINITION,
  manifest: MARKDOWN_TO_HTML_MANIFEST,
};
