import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FONT_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "font-inspector",
  "name": "Font Vista previa",
  "shortDescription": "Font Vista previa: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Font Vista previa: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "font-inspector",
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
    "font",
    "inspector",
    "font preview",
    "design"
  ]
};

export const FONT_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'font-inspector',
  title: "Font Vista previa",
  shortDescription: "Font Vista previa: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/font-inspector',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./font-inspector.component').then((m) => m.FontInspectorComponent),
};

export const FONT_INSPECTOR_FEATURE: FeatureEntry = {
  definition: FONT_INSPECTOR_DEFINITION,
  manifest: FONT_INSPECTOR_MANIFEST,
};
