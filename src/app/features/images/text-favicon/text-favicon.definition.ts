import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_FAVICON_DEFINITION: ToolDefinition = {
  "id": "text-favicon",
  "name": "Letter / Emoji Favicon",
  "shortDescription": "Letter / Emoji Favicon: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Letter / Emoji Favicon: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "minFiles": 0,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "text-favicon",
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
    "text",
    "favicon",
    "letter / emoji favicon",
    "images"
  ]
};

export const TEXT_FAVICON_MANIFEST: FeatureManifest = {
  id: 'text-favicon',
  title: "Letter / Emoji Favicon",
  shortDescription: "Letter / Emoji Favicon: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/text-favicon',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./text-favicon.component').then((m) => m.TextFaviconComponent),
};

export const TEXT_FAVICON_FEATURE: FeatureEntry = {
  definition: TEXT_FAVICON_DEFINITION,
  manifest: TEXT_FAVICON_MANIFEST,
};
