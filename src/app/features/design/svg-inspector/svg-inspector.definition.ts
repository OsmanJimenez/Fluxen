import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SVG_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "svg-inspector",
  "name": "SVG Inspector",
  "shortDescription": "SVG Inspector: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "SVG Inspector: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "svg-inspector",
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
    "inspector",
    "svg inspector",
    "design"
  ]
};

export const SVG_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'svg-inspector',
  title: "SVG Inspector",
  shortDescription: "SVG Inspector: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/svg-inspector',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./svg-inspector.component').then((m) => m.SvgInspectorComponent),
};

export const SVG_INSPECTOR_FEATURE: FeatureEntry = {
  definition: SVG_INSPECTOR_DEFINITION,
  manifest: SVG_INSPECTOR_MANIFEST,
};
