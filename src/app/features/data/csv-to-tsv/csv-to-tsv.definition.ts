import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_TO_TSV_DEFINITION: ToolDefinition = {
  "id": "csv-to-tsv",
  "name": "CSV a TSV",
  "shortDescription": "CSV a TSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "CSV a TSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-to-tsv",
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
    "tsv",
    "csv to tsv",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_TO_TSV_MANIFEST: FeatureManifest = {
  id: 'csv-to-tsv',
  title: "CSV a TSV",
  shortDescription: "CSV a TSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-to-tsv',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-to-tsv.component').then((m) => m.CsvToTsvComponent),
};

export const CSV_TO_TSV_FEATURE: FeatureEntry = {
  definition: CSV_TO_TSV_DEFINITION,
  manifest: CSV_TO_TSV_MANIFEST,
};
