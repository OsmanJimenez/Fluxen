import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HEX_VIEWER_DEFINITION: ToolDefinition = {
  "id": "hex-viewer",
  "name": "Hex Visor",
  "shortDescription": "Hex Visor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Hex Visor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "file-inspector",
  "operationId": "hex-viewer",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "hex",
    "viewer",
    "hex viewer",
    "developer"
  ]
};

export const HEX_VIEWER_MANIFEST: FeatureManifest = {
  id: 'hex-viewer',
  title: "Hex Visor",
  shortDescription: "Hex Visor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/hex-viewer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./hex-viewer.component').then((m) => m.HexViewerComponent),
};

export const HEX_VIEWER_FEATURE: FeatureEntry = {
  definition: HEX_VIEWER_DEFINITION,
  manifest: HEX_VIEWER_MANIFEST,
};
