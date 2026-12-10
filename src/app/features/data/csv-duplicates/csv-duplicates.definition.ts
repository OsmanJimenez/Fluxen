import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_DUPLICATES_DEFINITION: ToolDefinition = {
  "id": "csv-duplicates",
  "name": "Duplicados Row Buscador",
  "shortDescription": "Duplicados Row Buscador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Duplicados Row Buscador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-duplicates",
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
    "duplicates",
    "duplicate row finder",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_DUPLICATES_MANIFEST: FeatureManifest = {
  id: 'csv-duplicates',
  title: "Duplicados Row Buscador",
  shortDescription: "Duplicados Row Buscador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-duplicates',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-duplicates.component').then((m) => m.CsvDuplicatesComponent),
};

export const CSV_DUPLICATES_FEATURE: FeatureEntry = {
  definition: CSV_DUPLICATES_DEFINITION,
  manifest: CSV_DUPLICATES_MANIFEST,
};
