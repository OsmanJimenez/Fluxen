import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FILE_SIZE_ANALYZER_DEFINITION: ToolDefinition = {
  "id": "file-size-analyzer",
  "name": "File Size Analyzer",
  "shortDescription": "File Size Analyzer See what takes up space in a folder",
  "description": "File Size Analyzer See what takes up space in a folder",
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
  "operationId": "file-size-analyzer",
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
    "size",
    "analyzer",
    "file size analyzer",
    "utilities"
  ]
};

export const FILE_SIZE_ANALYZER_MANIFEST: FeatureManifest = {
  id: 'file-size-analyzer',
  title: "File Size Analyzer",
  shortDescription: "File Size Analyzer See what takes up space in a folder",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/file-size-analyzer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./file-size-analyzer.component').then((m) => m.FileSizeAnalyzerComponent),
};

export const FILE_SIZE_ANALYZER_FEATURE: FeatureEntry = {
  definition: FILE_SIZE_ANALYZER_DEFINITION,
  manifest: FILE_SIZE_ANALYZER_MANIFEST,
};
