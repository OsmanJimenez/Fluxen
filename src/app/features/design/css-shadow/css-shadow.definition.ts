import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_SHADOW_DEFINITION: ToolDefinition = {
  "id": "css-shadow",
  "name": "Sombra Generador",
  "shortDescription": "Sombra Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Sombra Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "css-shadow",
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
    "shadow",
    "shadow generator",
    "design"
  ]
};

export const CSS_SHADOW_MANIFEST: FeatureManifest = {
  id: 'css-shadow',
  title: "Sombra Generador",
  shortDescription: "Sombra Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/css-shadow',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./css-shadow.component').then((m) => m.CssShadowComponent),
};

export const CSS_SHADOW_FEATURE: FeatureEntry = {
  definition: CSS_SHADOW_DEFINITION,
  manifest: CSS_SHADOW_MANIFEST,
};
