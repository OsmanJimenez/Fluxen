import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_DIFF_DEFINITION: ToolDefinition = {
  "id": "markdown-diff",
  "name": "Markdown Diff",
  "shortDescription": "Markdown Diff: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Markdown Diff: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "markdown-diff",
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
    "diff",
    "markdown diff",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_DIFF_MANIFEST: FeatureManifest = {
  id: 'markdown-diff',
  title: "Markdown Diff",
  shortDescription: "Markdown Diff: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-diff',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-diff.component').then((m) => m.MarkdownDiffComponent),
};

export const MARKDOWN_DIFF_FEATURE: FeatureEntry = {
  definition: MARKDOWN_DIFF_DEFINITION,
  manifest: MARKDOWN_DIFF_MANIFEST,
};
