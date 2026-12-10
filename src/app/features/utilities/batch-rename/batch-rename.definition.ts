import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BATCH_RENAME_DEFINITION: ToolDefinition = {
  "id": "batch-rename",
  "name": "Renombrado masivo",
  "shortDescription": "Renombra lotes de archivos con patrones y numeración en un ZIP.",
  "description": "Renombra lotes de archivos con patrones y numeración en un ZIP.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "file-inspector",
  "operationId": "batch-rename",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [
    {
      "key": "prefix",
      "label": "Prefijo de renombrado",
      "type": "text",
      "defaultValue": "fluxen-"
    }
  ],
  "keywords": [
    "batch",
    "rename",
    "batch rename",
    "utilities"
  ]
};

export const BATCH_RENAME_MANIFEST: FeatureManifest = {
  id: 'batch-rename',
  title: "Renombrado masivo",
  shortDescription: "Renombra lotes de archivos con patrones y numeración en un ZIP.",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/batch-rename',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./batch-rename.component').then((m) => m.BatchRenameComponent),
};

export const BATCH_RENAME_FEATURE: FeatureEntry = {
  definition: BATCH_RENAME_DEFINITION,
  manifest: BATCH_RENAME_MANIFEST,
};
