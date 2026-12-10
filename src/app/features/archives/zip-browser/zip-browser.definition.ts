import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ZIP_BROWSER_DEFINITION: ToolDefinition = {
  "id": "zip-browser",
  "name": "Archive Browser",
  "shortDescription": "Archive Browser: crea, inspecciona y extrae archivos comprimidos con vista previa y exportación directa.",
  "description": "Archive Browser: crea, inspecciona y extrae archivos comprimidos con vista previa y exportación directa.",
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
  "operationId": "zip-browser",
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
    "browser",
    "archive browser",
    "archives"
  ]
};

export const ZIP_BROWSER_MANIFEST: FeatureManifest = {
  id: 'zip-browser',
  title: "Archive Browser",
  shortDescription: "Archive Browser: crea, inspecciona y extrae archivos comprimidos con vista previa y exportación directa.",
  category: 'archives',
  experienceKind: 'transformer',
  route: 'tool/zip-browser',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./zip-browser.component').then((m) => m.ZipBrowserComponent),
};

export const ZIP_BROWSER_FEATURE: FeatureEntry = {
  definition: ZIP_BROWSER_DEFINITION,
  manifest: ZIP_BROWSER_MANIFEST,
};
