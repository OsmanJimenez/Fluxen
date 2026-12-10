import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FIND_REPLACE_DEFINITION: ToolDefinition = {
  "id": "find-replace",
  "name": "Buscar y reemplazar",
  "shortDescription": "Buscar y reemplazar: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Buscar y reemplazar: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "find-replace",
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
    "find",
    "replace",
    "find & replace",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const FIND_REPLACE_MANIFEST: FeatureManifest = {
  id: 'find-replace',
  title: "Buscar y reemplazar",
  shortDescription: "Buscar y reemplazar: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/find-replace',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./find-replace.component').then((m) => m.FindReplaceComponent),
};

export const FIND_REPLACE_FEATURE: FeatureEntry = {
  definition: FIND_REPLACE_DEFINITION,
  manifest: FIND_REPLACE_MANIFEST,
};
