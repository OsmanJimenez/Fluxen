import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PX_TO_REM_DEFINITION: ToolDefinition = {
  "id": "px-to-rem",
  "name": "px ⇄ rem / em Conversor",
  "shortDescription": "px ⇄ rem / em Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "px ⇄ rem / em Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "px-to-rem",
  "operationType": "calculate",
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
    "px",
    "to",
    "rem",
    "px ⇄ rem / em converter",
    "developer"
  ]
};

export const PX_TO_REM_MANIFEST: FeatureManifest = {
  id: 'px-to-rem',
  title: "px ⇄ rem / em Conversor",
  shortDescription: "px ⇄ rem / em Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/px-to-rem',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./px-to-rem.component').then((m) => m.PxToRemComponent),
};

export const PX_TO_REM_FEATURE: FeatureEntry = {
  definition: PX_TO_REM_DEFINITION,
  manifest: PX_TO_REM_MANIFEST,
};
