import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GIF_MAKER_DEFINITION: ToolDefinition = {
  "id": "gif-maker",
  "name": "GIF Creador",
  "shortDescription": "GIF Creador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "GIF Creador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "gif-maker",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "La codificación de GIF animado multipágina requiere un codificador GIF dedicado no instalado en este bundle."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "gif",
    "maker",
    "gif maker",
    "images"
  ]
};

export const GIF_MAKER_MANIFEST: FeatureManifest = {
  id: 'gif-maker',
  title: "GIF Creador",
  shortDescription: "GIF Creador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/gif-maker',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./gif-maker.component').then((m) => m.GifMakerComponent),
};

export const GIF_MAKER_FEATURE: FeatureEntry = {
  definition: GIF_MAKER_DEFINITION,
  manifest: GIF_MAKER_MANIFEST,
};
