import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DUPLICATE_FILES_DEFINITION: ToolDefinition = {
  "id": "duplicate-files",
  "name": "Buscador de archivos duplicados",
  "shortDescription": "Identifica archivos idénticos comparando sus huellas SHA-256.",
  "description": "Identifica archivos idénticos comparando sus huellas SHA-256.",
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
  "operationId": "duplicate-files",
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
    "duplicate",
    "files",
    "duplicate file finder",
    "utilities"
  ]
};

export const DUPLICATE_FILES_MANIFEST: FeatureManifest = {
  id: 'duplicate-files',
  title: "Buscador de archivos duplicados",
  shortDescription: "Identifica archivos idénticos comparando sus huellas SHA-256.",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/duplicate-files',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./duplicate-files.component').then((m) => m.DuplicateFilesComponent),
};

export const DUPLICATE_FILES_FEATURE: FeatureEntry = {
  definition: DUPLICATE_FILES_DEFINITION,
  manifest: DUPLICATE_FILES_MANIFEST,
};
