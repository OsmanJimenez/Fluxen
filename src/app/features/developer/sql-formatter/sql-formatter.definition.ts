import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SQL_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "sql-formatter",
  "name": "SQL Formateador",
  "shortDescription": "SQL Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "SQL Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "sql-formatter",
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
    "formatter",
    "sql formatter",
    "developer"
  ],
  "sampleInput": "select id, nombre, ciudad from usuarios where activo = 1 order by nombre asc"
};

export const SQL_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'sql-formatter',
  title: "SQL Formateador",
  shortDescription: "SQL Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/sql-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sql-formatter.component').then((m) => m.SqlFormatterComponent),
};

export const SQL_FORMATTER_FEATURE: FeatureEntry = {
  definition: SQL_FORMATTER_DEFINITION,
  manifest: SQL_FORMATTER_MANIFEST,
};
