import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HASHTAG_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "hashtag-formatter",
  "name": "Hashtag Formateador",
  "shortDescription": "Hashtag Formateador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "Hashtag Formateador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "hashtag-formatter",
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
    "hashtag",
    "formatter",
    "hashtag formatter",
    "social"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const HASHTAG_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'hashtag-formatter',
  title: "Hashtag Formateador",
  shortDescription: "Hashtag Formateador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'transformer',
  route: 'tool/hashtag-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./hashtag-formatter.component').then((m) => m.HashtagFormatterComponent),
};

export const HASHTAG_FORMATTER_FEATURE: FeatureEntry = {
  definition: HASHTAG_FORMATTER_DEFINITION,
  manifest: HASHTAG_FORMATTER_MANIFEST,
};
