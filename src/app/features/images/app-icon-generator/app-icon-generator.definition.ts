import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const APP_ICON_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "app-icon-generator",
  "name": "App Icon Generador",
  "shortDescription": "App Icon Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "App Icon Generador: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "app-icon-generator",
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
    "app",
    "icon",
    "generator",
    "app icon generator",
    "images"
  ]
};

export const APP_ICON_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'app-icon-generator',
  title: "App Icon Generador",
  shortDescription: "App Icon Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/app-icon-generator',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./app-icon-generator.component').then((m) => m.AppIconGeneratorComponent),
};

export const APP_ICON_GENERATOR_FEATURE: FeatureEntry = {
  definition: APP_ICON_GENERATOR_DEFINITION,
  manifest: APP_ICON_GENERATOR_MANIFEST,
};
