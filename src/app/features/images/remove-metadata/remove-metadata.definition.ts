import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_METADATA_DEFINITION: ToolDefinition = {
  "id": "remove-metadata",
  "name": "Eliminar Metadata",
  "shortDescription": "Eliminar Metadata: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Eliminar Metadata: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "remove-metadata",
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
    "remove",
    "metadata",
    "remove metadata",
    "images"
  ]
};

export const REMOVE_METADATA_MANIFEST: FeatureManifest = {
  id: 'remove-metadata',
  title: "Eliminar Metadata",
  shortDescription: "Eliminar Metadata: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/remove-metadata',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-metadata.component').then((m) => m.RemoveMetadataComponent),
};

export const REMOVE_METADATA_FEATURE: FeatureEntry = {
  definition: REMOVE_METADATA_DEFINITION,
  manifest: REMOVE_METADATA_MANIFEST,
};
