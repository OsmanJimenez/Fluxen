import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_EMPTY_LINES_DEFINITION: ToolDefinition = {
  "id": "remove-empty-lines",
  "name": "Eliminar Vacías Líneas",
  "shortDescription": "Eliminar Vacías Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Eliminar Vacías Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "remove-empty-lines",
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
    "remove",
    "empty",
    "lines",
    "remove empty lines",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const REMOVE_EMPTY_LINES_MANIFEST: FeatureManifest = {
  id: 'remove-empty-lines',
  title: "Eliminar Vacías Líneas",
  shortDescription: "Eliminar Vacías Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/remove-empty-lines',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-empty-lines.component').then((m) => m.RemoveEmptyLinesComponent),
};

export const REMOVE_EMPTY_LINES_FEATURE: FeatureEntry = {
  definition: REMOVE_EMPTY_LINES_DEFINITION,
  manifest: REMOVE_EMPTY_LINES_MANIFEST,
};
