import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UNIX_TIMESTAMP_DEFINITION: ToolDefinition = {
  "id": "unix-timestamp",
  "name": "Unix Timestamp",
  "shortDescription": "Unix Timestamp: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Unix Timestamp: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "unix-timestamp",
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
    "unix",
    "timestamp",
    "unix timestamp",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const UNIX_TIMESTAMP_MANIFEST: FeatureManifest = {
  id: 'unix-timestamp',
  title: "Unix Timestamp",
  shortDescription: "Unix Timestamp: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/unix-timestamp',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./unix-timestamp.component').then((m) => m.UnixTimestampComponent),
};

export const UNIX_TIMESTAMP_FEATURE: FeatureEntry = {
  definition: UNIX_TIMESTAMP_DEFINITION,
  manifest: UNIX_TIMESTAMP_MANIFEST,
};
