import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FILE_COMPARE_DEFINITION: ToolDefinition = {
  "id": "file-compare",
  "name": "Comparar archivos",
  "shortDescription": "Comprueba si dos archivos son idénticos byte a byte y ubica diferencias.",
  "description": "Comprueba si dos archivos son idénticos byte a byte y ubica diferencias.",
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
  "operationId": "file-compare",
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
  "parameters": [],
  "keywords": [
    "file",
    "compare",
    "file compare",
    "utilities"
  ]
};

export const FILE_COMPARE_MANIFEST: FeatureManifest = {
  id: 'file-compare',
  title: "Comparar archivos",
  shortDescription: "Comprueba si dos archivos son idénticos byte a byte y ubica diferencias.",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/file-compare',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./file-compare.component').then((m) => m.FileCompareComponent),
};

export const FILE_COMPARE_FEATURE: FeatureEntry = {
  definition: FILE_COMPARE_DEFINITION,
  manifest: FILE_COMPARE_MANIFEST,
};
