import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_PREVIEW_DEFINITION: ToolDefinition = {
  "id": "markdown-preview",
  "name": "Markdown Vista previa",
  "shortDescription": "Markdown Vista previa: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Markdown Vista previa: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "markdown-preview",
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
    "preview",
    "markdown preview",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_PREVIEW_MANIFEST: FeatureManifest = {
  id: 'markdown-preview',
  title: "Markdown Vista previa",
  shortDescription: "Markdown Vista previa: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-preview',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-preview.component').then((m) => m.MarkdownPreviewComponent),
};

export const MARKDOWN_PREVIEW_FEATURE: FeatureEntry = {
  definition: MARKDOWN_PREVIEW_DEFINITION,
  manifest: MARKDOWN_PREVIEW_MANIFEST,
};
