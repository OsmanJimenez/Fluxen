import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_MERGE_COLUMNS_DEFINITION: ToolDefinition = {
  "id": "csv-merge-columns",
  "name": "Column Fusión",
  "shortDescription": "Column Fusión: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Column Fusión: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-merge-columns",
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
    "merge",
    "columns",
    "column merger",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_MERGE_COLUMNS_MANIFEST: FeatureManifest = {
  id: 'csv-merge-columns',
  title: "Column Fusión",
  shortDescription: "Column Fusión: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-merge-columns',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-merge-columns.component').then((m) => m.CsvMergeColumnsComponent),
};

export const CSV_MERGE_COLUMNS_FEATURE: FeatureEntry = {
  definition: CSV_MERGE_COLUMNS_DEFINITION,
  manifest: CSV_MERGE_COLUMNS_MANIFEST,
};
