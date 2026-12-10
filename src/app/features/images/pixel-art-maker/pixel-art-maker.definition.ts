import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PIXEL_ART_MAKER_DEFINITION: ToolDefinition = {
  "id": "pixel-art-maker",
  "name": "Pixelate Imagen",
  "shortDescription": "Pixelate Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Pixelate Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "pixel-art-maker",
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
  "parameters": [
    {
      "key": "pixelSize",
      "label": "Tamaño de píxel (px)",
      "type": "range",
      "defaultValue": 10,
      "min": 2,
      "max": 40,
      "step": 2,
      "unit": "px"
    }
  ],
  "keywords": [
    "pixel",
    "art",
    "maker",
    "pixelate image",
    "images"
  ]
};

export const PIXEL_ART_MAKER_MANIFEST: FeatureManifest = {
  id: 'pixel-art-maker',
  title: "Pixelate Imagen",
  shortDescription: "Pixelate Imagen: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/pixel-art-maker',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pixel-art-maker.component').then((m) => m.PixelArtMakerComponent),
};

export const PIXEL_ART_MAKER_FEATURE: FeatureEntry = {
  definition: PIXEL_ART_MAKER_DEFINITION,
  manifest: PIXEL_ART_MAKER_MANIFEST,
};
