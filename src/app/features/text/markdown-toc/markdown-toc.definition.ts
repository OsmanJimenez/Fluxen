import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_TOC_DEFINITION: ToolDefinition = {
  "id": "markdown-toc",
  "name": "Markdown TOC Generador",
  "shortDescription": "Markdown TOC Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Markdown TOC Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "markdown-toc",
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
    "toc",
    "markdown toc generator",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_TOC_MANIFEST: FeatureManifest = {
  id: 'markdown-toc',
  title: "Markdown TOC Generador",
  shortDescription: "Markdown TOC Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-toc',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-toc.component').then((m) => m.MarkdownTocComponent),
};

export const MARKDOWN_TOC_FEATURE: FeatureEntry = {
  definition: MARKDOWN_TOC_DEFINITION,
  manifest: MARKDOWN_TOC_MANIFEST,
};
