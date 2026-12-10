import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SVG_TO_PNG_DEFINITION: ToolDefinition = {
  "id": "svg-to-png",
  "name": "SVG a PNG",
  "shortDescription": "SVG a PNG: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "SVG a PNG: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "svg-to-png",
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
    "svg",
    "to",
    "png",
    "svg to png",
    "images"
  ]
};

export const SVG_TO_PNG_MANIFEST: FeatureManifest = {
  id: 'svg-to-png',
  title: "SVG a PNG",
  shortDescription: "SVG a PNG: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/svg-to-png',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./svg-to-png.component').then((m) => m.SvgToPngComponent),
};

export const SVG_TO_PNG_FEATURE: FeatureEntry = {
  definition: SVG_TO_PNG_DEFINITION,
  manifest: SVG_TO_PNG_MANIFEST,
};
