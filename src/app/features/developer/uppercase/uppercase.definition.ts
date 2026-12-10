import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UPPERCASE_DEFINITION: ToolDefinition = {
  "id": "uppercase",
  "name": "UPPERCASE",
  "shortDescription": "UPPERCASE: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "UPPERCASE: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "uppercase",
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
    "uppercase",
    "uppercase",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const UPPERCASE_MANIFEST: FeatureManifest = {
  id: 'uppercase',
  title: "UPPERCASE",
  shortDescription: "UPPERCASE: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/uppercase',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./uppercase.component').then((m) => m.UppercaseComponent),
};

export const UPPERCASE_FEATURE: FeatureEntry = {
  definition: UPPERCASE_DEFINITION,
  manifest: UPPERCASE_MANIFEST,
};
