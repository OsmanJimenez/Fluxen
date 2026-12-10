import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_SPLIT_COLUMN_DEFINITION: ToolDefinition = {
  "id": "csv-split-column",
  "name": "Column Divisor",
  "shortDescription": "Column Divisor: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Column Divisor: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-split-column",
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
    "split",
    "column",
    "column splitter",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_SPLIT_COLUMN_MANIFEST: FeatureManifest = {
  id: 'csv-split-column',
  title: "Column Divisor",
  shortDescription: "Column Divisor: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-split-column',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-split-column.component').then((m) => m.CsvSplitColumnComponent),
};

export const CSV_SPLIT_COLUMN_FEATURE: FeatureEntry = {
  definition: CSV_SPLIT_COLUMN_DEFINITION,
  manifest: CSV_SPLIT_COLUMN_MANIFEST,
};
