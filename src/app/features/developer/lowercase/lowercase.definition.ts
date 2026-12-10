import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LOWERCASE_DEFINITION: ToolDefinition = {
  "id": "lowercase",
  "name": "lowercase",
  "shortDescription": "lowercase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "lowercase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "lowercase",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "lowercase",
    "lowercase",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const LOWERCASE_MANIFEST: FeatureManifest = {
  id: 'lowercase',
  title: "lowercase",
  shortDescription: "lowercase: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/lowercase',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./lowercase.component').then((m) => m.LowercaseComponent),
};

export const LOWERCASE_FEATURE: FeatureEntry = {
  definition: LOWERCASE_DEFINITION,
  manifest: LOWERCASE_MANIFEST,
};
