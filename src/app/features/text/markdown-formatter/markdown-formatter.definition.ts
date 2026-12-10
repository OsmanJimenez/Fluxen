import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "markdown-formatter",
  "name": "Markdown Formateador",
  "shortDescription": "Markdown Formateador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Markdown Formateador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "markdown-formatter",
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
    "formatter",
    "markdown formatter",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'markdown-formatter',
  title: "Markdown Formateador",
  shortDescription: "Markdown Formateador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-formatter.component').then((m) => m.MarkdownFormatterComponent),
};

export const MARKDOWN_FORMATTER_FEATURE: FeatureEntry = {
  definition: MARKDOWN_FORMATTER_DEFINITION,
  manifest: MARKDOWN_FORMATTER_MANIFEST,
};
