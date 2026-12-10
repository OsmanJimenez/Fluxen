import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FILE_HASH_DEFINITION: ToolDefinition = {
  "id": "file-hash",
  "name": "File Hash / Checksum",
  "shortDescription": "File Hash / Checksum SHA-256, SHA-384, SHA-512 and SHA-1 of any file, verify downloads",
  "description": "File Hash / Checksum SHA-256, SHA-384, SHA-512 and SHA-1 of any file, verify downloads",
  "category": "developer",
  "icon": "fx-dev",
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
  "engineId": "web-crypto",
  "operationId": "file-hash",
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
    "hash",
    "file hash / checksum",
    "developer"
  ]
};

export const FILE_HASH_MANIFEST: FeatureManifest = {
  id: 'file-hash',
  title: "File Hash / Checksum",
  shortDescription: "File Hash / Checksum SHA-256, SHA-384, SHA-512 and SHA-1 of any file, verify downloads",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/file-hash',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./file-hash.component').then((m) => m.FileHashComponent),
};

export const FILE_HASH_FEATURE: FeatureEntry = {
  definition: FILE_HASH_DEFINITION,
  manifest: FILE_HASH_MANIFEST,
};
