import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COLOR_BLINDNESS_SIMULATOR_DEFINITION: ToolDefinition = {
  "id": "color-blindness-simulator",
  "name": "Color Blindness Simulador",
  "shortDescription": "Color Blindness Simulador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Color Blindness Simulador: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "color-blindness-simulator",
  "operationType": "generate",
  "fidelity": "lossy",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "color",
    "blindness",
    "simulator",
    "color blindness simulator",
    "images"
  ]
};

export const COLOR_BLINDNESS_SIMULATOR_MANIFEST: FeatureManifest = {
  id: 'color-blindness-simulator',
  title: "Color Blindness Simulador",
  shortDescription: "Color Blindness Simulador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'generator',
  route: 'tool/color-blindness-simulator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./color-blindness-simulator.component').then((m) => m.ColorBlindnessSimulatorComponent),
};

export const COLOR_BLINDNESS_SIMULATOR_FEATURE: FeatureEntry = {
  definition: COLOR_BLINDNESS_SIMULATOR_DEFINITION,
  manifest: COLOR_BLINDNESS_SIMULATOR_MANIFEST,
};
