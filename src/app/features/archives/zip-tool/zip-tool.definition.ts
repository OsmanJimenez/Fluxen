import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ZIP_TOOL_DEFINITION: ToolDefinition = {
  "id": "zip-tool",
  "name": "ZIP Extractor",
  "shortDescription": "ZIP Extractor 100% local en tu navegador sin subir datos a servidores.",
  "description": "ZIP Extractor 100% local en tu navegador sin subir datos a servidores.",
  "category": "archives",
  "icon": "fx-archive",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": ".zip,application/zip",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "zip-js",
  "operationId": "zip-tool",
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
    "zip",
    "tool",
    "zip extractor",
    "archives"
  ]
};

export const ZIP_TOOL_MANIFEST: FeatureManifest = {
  id: 'zip-tool',
  title: "ZIP Extractor",
  shortDescription: "ZIP Extractor 100% local en tu navegador sin subir datos a servidores.",
  category: 'archives',
  experienceKind: 'transformer',
  route: 'tool/zip-tool',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./zip-tool.component').then((m) => m.ZipToolComponent),
};

export const ZIP_TOOL_FEATURE: FeatureEntry = {
  definition: ZIP_TOOL_DEFINITION,
  manifest: ZIP_TOOL_MANIFEST,
};
