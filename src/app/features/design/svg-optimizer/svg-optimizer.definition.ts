import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SVG_OPTIMIZER_DEFINITION: ToolDefinition = {
  "id": "svg-optimizer",
  "name": "SVG Optimizador",
  "shortDescription": "SVG Optimizador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "SVG Optimizador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "svg-optimizer",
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
    "svg",
    "optimizer",
    "svg optimizer",
    "design"
  ]
};

export const SVG_OPTIMIZER_MANIFEST: FeatureManifest = {
  id: 'svg-optimizer',
  title: "SVG Optimizador",
  shortDescription: "SVG Optimizador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/svg-optimizer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./svg-optimizer.component').then((m) => m.SvgOptimizerComponent),
};

export const SVG_OPTIMIZER_FEATURE: FeatureEntry = {
  definition: SVG_OPTIMIZER_DEFINITION,
  manifest: SVG_OPTIMIZER_MANIFEST,
};
