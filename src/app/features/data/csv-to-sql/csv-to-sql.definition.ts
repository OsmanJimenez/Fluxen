import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_TO_SQL_DEFINITION: ToolDefinition = {
  "id": "csv-to-sql",
  "name": "CSV a SQL INSERT",
  "shortDescription": "CSV a SQL INSERT: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "CSV a SQL INSERT: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "category": "data",
  "icon": "fx-data",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".csv,.tsv,.json,.txt",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "data-studio",
  "operationId": "csv-to-sql",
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
    "csv",
    "to",
    "sql",
    "csv to sql insert",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_TO_SQL_MANIFEST: FeatureManifest = {
  id: 'csv-to-sql',
  title: "CSV a SQL INSERT",
  shortDescription: "CSV a SQL INSERT: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-to-sql',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-to-sql.component').then((m) => m.CsvToSqlComponent),
};

export const CSV_TO_SQL_FEATURE: FeatureEntry = {
  definition: CSV_TO_SQL_DEFINITION,
  manifest: CSV_TO_SQL_MANIFEST,
};
