import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_ANALYZER_DEFINITION: ToolDefinition = {
  "id": "text-analyzer",
  "name": "Text Analyzer",
  "shortDescription": "Text · Markdown Text Analyzer Words, sentences, paragraphs, reading time",
  "description": "Text · Markdown Text Analyzer Words, sentences, paragraphs, reading time",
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
  "operationId": "text-analyzer",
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
    "text",
    "analyzer",
    "text analyzer",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TEXT_ANALYZER_MANIFEST: FeatureManifest = {
  id: 'text-analyzer',
  title: "Text Analyzer",
  shortDescription: "Text · Markdown Text Analyzer Words, sentences, paragraphs, reading time",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/text-analyzer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./text-analyzer.component').then((m) => m.TextAnalyzerComponent),
};

export const TEXT_ANALYZER_FEATURE: FeatureEntry = {
  definition: TEXT_ANALYZER_DEFINITION,
  manifest: TEXT_ANALYZER_MANIFEST,
};
