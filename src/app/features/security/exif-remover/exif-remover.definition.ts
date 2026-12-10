import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXIF_REMOVER_DEFINITION: ToolDefinition = {
  "id": "exif-remover",
  "name": "EXIF Remover",
  "shortDescription": "Image EXIF Remover Remove location and camera data from photos",
  "description": "Image EXIF Remover Remove location and camera data from photos",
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
  "operationId": "exif-remover",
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
    "remover",
    "exif remover",
    "security"
  ]
};

export const EXIF_REMOVER_MANIFEST: FeatureManifest = {
  id: 'exif-remover',
  title: "EXIF Remover",
  shortDescription: "Image EXIF Remover Remove location and camera data from photos",
  category: 'security',
  experienceKind: 'transformer',
  route: 'tool/exif-remover',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./exif-remover.component').then((m) => m.ExifRemoverComponent),
};

export const EXIF_REMOVER_FEATURE: FeatureEntry = {
  definition: EXIF_REMOVER_DEFINITION,
  manifest: EXIF_REMOVER_MANIFEST,
};
