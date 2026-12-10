import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_WATERMARK_DEFINITION: ToolDefinition = {
  "id": "image-watermark",
  "name": "Marca de agua en imagen",
  "shortDescription": "Añade texto o logotipo con posición, tamaño y opacidad controlados.",
  "description": "Añade texto o logotipo con posición, tamaño y opacidad controlados.",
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
  "operationId": "image-watermark",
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
      "key": "text",
      "label": "Texto de marca de agua",
      "type": "text",
      "defaultValue": "FLUXEN"
    },
    {
      "key": "opacity",
      "label": "Opacidad (%)",
      "type": "range",
      "defaultValue": 45,
      "min": 10,
      "max": 100,
      "step": 5,
      "unit": "%"
    }
  ],
  "keywords": [
    "image",
    "watermark",
    "image watermark",
    "images"
  ]
};

export const IMAGE_WATERMARK_MANIFEST: FeatureManifest = {
  id: 'image-watermark',
  title: "Marca de agua en imagen",
  shortDescription: "Añade texto o logotipo con posición, tamaño y opacidad controlados.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-watermark',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-watermark.component').then((m) => m.ImageWatermarkComponent),
};

export const IMAGE_WATERMARK_FEATURE: FeatureEntry = {
  definition: IMAGE_WATERMARK_DEFINITION,
  manifest: IMAGE_WATERMARK_MANIFEST,
};
