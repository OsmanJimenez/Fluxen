import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LINE_BREAK_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "line-break-formatter",
  "name": "Line Break Formatter",
  "shortDescription": "Line Break Formatter Keep blank lines in Instagram and LinkedIn posts",
  "description": "Line Break Formatter Keep blank lines in Instagram and LinkedIn posts",
  "category": "social",
  "icon": "fx-social",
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
  "operationId": "line-break-formatter",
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
    "line",
    "break",
    "formatter",
    "line break formatter",
    "social"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const LINE_BREAK_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'line-break-formatter',
  title: "Line Break Formatter",
  shortDescription: "Line Break Formatter Keep blank lines in Instagram and LinkedIn posts",
  category: 'social',
  experienceKind: 'transformer',
  route: 'tool/line-break-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./line-break-formatter.component').then((m) => m.LineBreakFormatterComponent),
};

export const LINE_BREAK_FORMATTER_FEATURE: FeatureEntry = {
  definition: LINE_BREAK_FORMATTER_DEFINITION,
  manifest: LINE_BREAK_FORMATTER_MANIFEST,
};
