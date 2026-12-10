import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TYPE_SCALE_DEFINITION: ToolDefinition = {
  "id": "type-scale",
  "name": "Type Scale",
  "shortDescription": "Type Scale: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Type Scale: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "type-scale",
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
    "type",
    "scale",
    "type scale",
    "design"
  ]
};

export const TYPE_SCALE_MANIFEST: FeatureManifest = {
  id: 'type-scale',
  title: "Type Scale",
  shortDescription: "Type Scale: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/type-scale',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./type-scale.component').then((m) => m.TypeScaleComponent),
};

export const TYPE_SCALE_FEATURE: FeatureEntry = {
  definition: TYPE_SCALE_DEFINITION,
  manifest: TYPE_SCALE_MANIFEST,
};
