import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXIF_VIEWER_DEFINITION: ToolDefinition = {
  "id": "exif-viewer",
  "name": "Inspector EXIF",
  "shortDescription": "Lee modelo de cámara, exposición, fecha y coordenadas GPS de una foto.",
  "description": "Lee modelo de cámara, exposición, fecha y coordenadas GPS de una foto.",
  "category": "security",
  "icon": "fx-security",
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
  "engineId": "native-canvas",
  "operationId": "exif-viewer",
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
    "exif",
    "viewer",
    "exif viewer",
    "security"
  ]
};

export const EXIF_VIEWER_MANIFEST: FeatureManifest = {
  id: 'exif-viewer',
  title: "Inspector EXIF",
  shortDescription: "Lee modelo de cámara, exposición, fecha y coordenadas GPS de una foto.",
  category: 'security',
  experienceKind: 'transformer',
  route: 'tool/exif-viewer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./exif-viewer.component').then((m) => m.ExifViewerComponent),
};

export const EXIF_VIEWER_FEATURE: FeatureEntry = {
  definition: EXIF_VIEWER_DEFINITION,
  manifest: EXIF_VIEWER_MANIFEST,
};
