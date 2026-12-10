import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_EDITOR_DEFINITION: ToolDefinition = {
  "id": "markdown-editor",
  "name": "Markdown Editor",
  "shortDescription": "Markdown Editor 100% local en tu navegador sin subir datos a servidores.",
  "description": "Markdown Editor 100% local en tu navegador sin subir datos a servidores.",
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
  "operationId": "markdown-editor",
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
    "editor",
    "markdown editor",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_EDITOR_MANIFEST: FeatureManifest = {
  id: 'markdown-editor',
  title: "Markdown Editor",
  shortDescription: "Markdown Editor 100% local en tu navegador sin subir datos a servidores.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-editor',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-editor.component').then((m) => m.MarkdownEditorComponent),
};

export const MARKDOWN_EDITOR_FEATURE: FeatureEntry = {
  definition: MARKDOWN_EDITOR_DEFINITION,
  manifest: MARKDOWN_EDITOR_MANIFEST,
};
