import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKDOWN_LINK_EXTRACTOR_DEFINITION: ToolDefinition = {
  "id": "markdown-link-extractor",
  "name": "Markdown Enlaces Extractor",
  "shortDescription": "Markdown Enlaces Extractor: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Markdown Enlaces Extractor: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "markdown-link-extractor",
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
    "link",
    "extractor",
    "markdown link extractor",
    "text"
  ],
  "sampleInput": "# Fluxen Universal\n\nProcesamiento **100% local** en tu navegador.\n\n- Privado\n- Rápido\n- Offline"
};

export const MARKDOWN_LINK_EXTRACTOR_MANIFEST: FeatureManifest = {
  id: 'markdown-link-extractor',
  title: "Markdown Enlaces Extractor",
  shortDescription: "Markdown Enlaces Extractor: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/markdown-link-extractor',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./markdown-link-extractor.component').then((m) => m.MarkdownLinkExtractorComponent),
};

export const MARKDOWN_LINK_EXTRACTOR_FEATURE: FeatureEntry = {
  definition: MARKDOWN_LINK_EXTRACTOR_DEFINITION,
  manifest: MARKDOWN_LINK_EXTRACTOR_MANIFEST,
};
