import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COLOR_TOOLS_DEFINITION: ToolDefinition = {
  "id": "color-tools",
  "name": "Color Tools",
  "shortDescription": "Color Tools: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Color Tools: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "color-tools",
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
    "color",
    "tools",
    "color tools",
    "developer"
  ]
};

export const COLOR_TOOLS_MANIFEST: FeatureManifest = {
  id: 'color-tools',
  title: "Color Tools",
  shortDescription: "Color Tools: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/color-tools',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./color-tools.component').then((m) => m.ColorToolsComponent),
};

export const COLOR_TOOLS_FEATURE: FeatureEntry = {
  definition: COLOR_TOOLS_DEFINITION,
  manifest: COLOR_TOOLS_MANIFEST,
};
