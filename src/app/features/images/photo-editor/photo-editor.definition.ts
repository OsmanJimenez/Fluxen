import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PHOTO_EDITOR_DEFINITION: ToolDefinition = {
  "id": "photo-editor",
  "name": "Foto Editor",
  "shortDescription": "Foto Editor: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Foto Editor: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "file-workspace",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "photo-editor",
  "operationType": "transform",
  "fidelity": "lossy",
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
    "photo",
    "editor",
    "photo editor",
    "images"
  ]
};

export const PHOTO_EDITOR_MANIFEST: FeatureManifest = {
  id: 'photo-editor',
  title: "Foto Editor",
  shortDescription: "Foto Editor: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/photo-editor',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./photo-editor.component').then((m) => m.PhotoEditorComponent),
};

export const PHOTO_EDITOR_FEATURE: FeatureEntry = {
  definition: PHOTO_EDITOR_DEFINITION,
  manifest: PHOTO_EDITOR_MANIFEST,
};
