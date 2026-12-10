import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SHUFFLE_LINES_DEFINITION: ToolDefinition = {
  "id": "shuffle-lines",
  "name": "Mezclar Líneas",
  "shortDescription": "Mezclar Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Mezclar Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "shuffle-lines",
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
    "shuffle",
    "lines",
    "shuffle lines",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SHUFFLE_LINES_MANIFEST: FeatureManifest = {
  id: 'shuffle-lines',
  title: "Mezclar Líneas",
  shortDescription: "Mezclar Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/shuffle-lines',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./shuffle-lines.component').then((m) => m.ShuffleLinesComponent),
};

export const SHUFFLE_LINES_FEATURE: FeatureEntry = {
  definition: SHUFFLE_LINES_DEFINITION,
  manifest: SHUFFLE_LINES_MANIFEST,
};
