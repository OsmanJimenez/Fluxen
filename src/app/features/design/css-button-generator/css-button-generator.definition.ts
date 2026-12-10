import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_BUTTON_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "css-button-generator",
  "name": "CSS Button Generador",
  "shortDescription": "CSS Button Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "CSS Button Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "category": "design",
  "icon": "fx-design",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "css-button-generator",
  "operationType": "generate",
  "fidelity": "lossless",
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
    "css",
    "button",
    "generator",
    "css button generator",
    "design"
  ]
};

export const CSS_BUTTON_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'css-button-generator',
  title: "CSS Button Generador",
  shortDescription: "CSS Button Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/css-button-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./css-button-generator.component').then((m) => m.CssButtonGeneratorComponent),
};

export const CSS_BUTTON_GENERATOR_FEATURE: FeatureEntry = {
  definition: CSS_BUTTON_GENERATOR_DEFINITION,
  manifest: CSS_BUTTON_GENERATOR_MANIFEST,
};
