import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const STRIP_HTML_TAGS_DEFINITION: ToolDefinition = {
  "id": "strip-html-tags",
  "name": "Limpiar HTML Tags",
  "shortDescription": "Limpiar HTML Tags: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Limpiar HTML Tags: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "strip-html-tags",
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
    "strip",
    "html",
    "tags",
    "strip html tags",
    "text"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const STRIP_HTML_TAGS_MANIFEST: FeatureManifest = {
  id: 'strip-html-tags',
  title: "Limpiar HTML Tags",
  shortDescription: "Limpiar HTML Tags: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/strip-html-tags',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./strip-html-tags.component').then((m) => m.StripHtmlTagsComponent),
};

export const STRIP_HTML_TAGS_FEATURE: FeatureEntry = {
  definition: STRIP_HTML_TAGS_DEFINITION,
  manifest: STRIP_HTML_TAGS_MANIFEST,
};
