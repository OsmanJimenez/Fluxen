import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SVG_TOOLS_DEFINITION: ToolDefinition = {
  "id": "svg-tools",
  "name": "SVG Visor",
  "shortDescription": "SVG Visor: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "SVG Visor: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "svg-tools",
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
    "tools",
    "svg viewer",
    "design"
  ]
};

export const SVG_TOOLS_MANIFEST: FeatureManifest = {
  id: 'svg-tools',
  title: "SVG Visor",
  shortDescription: "SVG Visor: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/svg-tools',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./svg-tools.component').then((m) => m.SvgToolsComponent),
};

export const SVG_TOOLS_FEATURE: FeatureEntry = {
  definition: SVG_TOOLS_DEFINITION,
  manifest: SVG_TOOLS_MANIFEST,
};
