import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_SORT_FILTER_DEFINITION: ToolDefinition = {
  "id": "csv-sort-filter",
  "name": "Ordenar & Filter Data",
  "shortDescription": "Ordenar & Filter Data: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Ordenar & Filter Data: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-sort-filter",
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
    "sort",
    "filter",
    "sort & filter data",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_SORT_FILTER_MANIFEST: FeatureManifest = {
  id: 'csv-sort-filter',
  title: "Ordenar & Filter Data",
  shortDescription: "Ordenar & Filter Data: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-sort-filter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-sort-filter.component').then((m) => m.CsvSortFilterComponent),
};

export const CSV_SORT_FILTER_FEATURE: FeatureEntry = {
  definition: CSV_SORT_FILTER_DEFINITION,
  manifest: CSV_SORT_FILTER_MANIFEST,
};
