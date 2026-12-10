import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CAPTION_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "caption-formatter",
  "name": "Caption Formateador",
  "shortDescription": "Caption Formateador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "Caption Formateador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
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
  "operationId": "caption-formatter",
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
    "caption",
    "formatter",
    "caption formatter",
    "social"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CAPTION_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'caption-formatter',
  title: "Caption Formateador",
  shortDescription: "Caption Formateador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'transformer',
  route: 'tool/caption-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./caption-formatter.component').then((m) => m.CaptionFormatterComponent),
};

export const CAPTION_FORMATTER_FEATURE: FeatureEntry = {
  definition: CAPTION_FORMATTER_DEFINITION,
  manifest: CAPTION_FORMATTER_MANIFEST,
};
