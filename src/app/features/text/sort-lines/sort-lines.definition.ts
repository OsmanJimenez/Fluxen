import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SORT_LINES_DEFINITION: ToolDefinition = {
  "id": "sort-lines",
  "name": "Ordenar Líneas",
  "shortDescription": "Ordenar Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Ordenar Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "sort-lines",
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
    "sort",
    "lines",
    "sort lines",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SORT_LINES_MANIFEST: FeatureManifest = {
  id: 'sort-lines',
  title: "Ordenar Líneas",
  shortDescription: "Ordenar Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/sort-lines',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sort-lines.component').then((m) => m.SortLinesComponent),
};

export const SORT_LINES_FEATURE: FeatureEntry = {
  definition: SORT_LINES_DEFINITION,
  manifest: SORT_LINES_MANIFEST,
};
