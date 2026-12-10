import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SQL_MINIFIER_DEFINITION: ToolDefinition = {
  "id": "sql-minifier",
  "name": "SQL Minifier",
  "shortDescription": "SQL SQL Minifier Collapse SQL onto a single line",
  "description": "SQL SQL Minifier Collapse SQL onto a single line",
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
  "operationId": "sql-minifier",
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
    "sql",
    "minifier",
    "sql minifier",
    "developer"
  ],
  "sampleInput": "select id, nombre, ciudad from usuarios where activo = 1 order by nombre asc"
};

export const SQL_MINIFIER_MANIFEST: FeatureManifest = {
  id: 'sql-minifier',
  title: "SQL Minifier",
  shortDescription: "SQL SQL Minifier Collapse SQL onto a single line",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/sql-minifier',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sql-minifier.component').then((m) => m.SqlMinifierComponent),
};

export const SQL_MINIFIER_FEATURE: FeatureEntry = {
  definition: SQL_MINIFIER_DEFINITION,
  manifest: SQL_MINIFIER_MANIFEST,
};
