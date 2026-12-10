import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_SHADOW_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "text-shadow-generator",
  "name": "Texto Sombra Generador",
  "shortDescription": "Texto Sombra Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Texto Sombra Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "text-shadow-generator",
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
    "text",
    "shadow",
    "generator",
    "text shadow generator",
    "design"
  ]
};

export const TEXT_SHADOW_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'text-shadow-generator',
  title: "Texto Sombra Generador",
  shortDescription: "Texto Sombra Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/text-shadow-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./text-shadow-generator.component').then((m) => m.TextShadowGeneratorComponent),
};

export const TEXT_SHADOW_GENERATOR_FEATURE: FeatureEntry = {
  definition: TEXT_SHADOW_GENERATOR_DEFINITION,
  manifest: TEXT_SHADOW_GENERATOR_MANIFEST,
};
