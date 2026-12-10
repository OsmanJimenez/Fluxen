import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SQL_INSERT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "sql-insert-generator",
  "name": "SQL INSERT Generator",
  "shortDescription": "SQL INSERT Generator Batch INSERTs for PostgreSQL, MySQL, SQLite and SQL Server",
  "description": "SQL INSERT Generator Batch INSERTs for PostgreSQL, MySQL, SQLite and SQL Server",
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
  "operationId": "sql-insert-generator",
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
    "insert",
    "generator",
    "sql insert generator",
    "developer"
  ],
  "sampleInput": "select id, nombre, ciudad from usuarios where activo = 1 order by nombre asc"
};

export const SQL_INSERT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'sql-insert-generator',
  title: "SQL INSERT Generator",
  shortDescription: "SQL INSERT Generator Batch INSERTs for PostgreSQL, MySQL, SQLite and SQL Server",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/sql-insert-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sql-insert-generator.component').then((m) => m.SqlInsertGeneratorComponent),
};

export const SQL_INSERT_GENERATOR_FEATURE: FeatureEntry = {
  definition: SQL_INSERT_GENERATOR_DEFINITION,
  manifest: SQL_INSERT_GENERATOR_MANIFEST,
};
