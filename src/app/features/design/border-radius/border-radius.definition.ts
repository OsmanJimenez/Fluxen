import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BORDER_RADIUS_DEFINITION: ToolDefinition = {
  "id": "border-radius",
  "name": "Borde Radio",
  "shortDescription": "Borde Radio: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Borde Radio: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "border-radius",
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
    "border",
    "radius",
    "border radius",
    "design"
  ]
};

export const BORDER_RADIUS_MANIFEST: FeatureManifest = {
  id: 'border-radius',
  title: "Borde Radio",
  shortDescription: "Borde Radio: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/border-radius',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./border-radius.component').then((m) => m.BorderRadiusComponent),
};

export const BORDER_RADIUS_FEATURE: FeatureEntry = {
  definition: BORDER_RADIUS_DEFINITION,
  manifest: BORDER_RADIUS_MANIFEST,
};
