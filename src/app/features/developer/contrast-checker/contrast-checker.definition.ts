import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CONTRAST_CHECKER_DEFINITION: ToolDefinition = {
  "id": "contrast-checker",
  "name": "Contraste Verificador",
  "shortDescription": "Contraste Verificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Contraste Verificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "contrast-checker",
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
    "contrast",
    "checker",
    "contrast checker",
    "developer"
  ]
};

export const CONTRAST_CHECKER_MANIFEST: FeatureManifest = {
  id: 'contrast-checker',
  title: "Contraste Verificador",
  shortDescription: "Contraste Verificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/contrast-checker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./contrast-checker.component').then((m) => m.ContrastCheckerComponent),
};

export const CONTRAST_CHECKER_FEATURE: FeatureEntry = {
  definition: CONTRAST_CHECKER_DEFINITION,
  manifest: CONTRAST_CHECKER_MANIFEST,
};
