import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SQL_IN_CLAUSE_DEFINITION: ToolDefinition = {
  "id": "sql-in-clause",
  "name": "SQL IN Clause Generador",
  "shortDescription": "SQL IN Clause Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "SQL IN Clause Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "sql-in-clause",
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
    "in",
    "clause",
    "sql in clause generator",
    "developer"
  ],
  "sampleInput": "select id, nombre, ciudad from usuarios where activo = 1 order by nombre asc"
};

export const SQL_IN_CLAUSE_MANIFEST: FeatureManifest = {
  id: 'sql-in-clause',
  title: "SQL IN Clause Generador",
  shortDescription: "SQL IN Clause Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/sql-in-clause',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sql-in-clause.component').then((m) => m.SqlInClauseComponent),
};

export const SQL_IN_CLAUSE_FEATURE: FeatureEntry = {
  definition: SQL_IN_CLAUSE_DEFINITION,
  manifest: SQL_IN_CLAUSE_MANIFEST,
};
