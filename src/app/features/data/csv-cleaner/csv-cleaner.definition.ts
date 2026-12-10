import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_CLEANER_DEFINITION: ToolDefinition = {
  "id": "csv-cleaner",
  "name": "CSV Limpiador",
  "shortDescription": "CSV Limpiador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "CSV Limpiador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-cleaner",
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
    "cleaner",
    "csv cleaner",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_CLEANER_MANIFEST: FeatureManifest = {
  id: 'csv-cleaner',
  title: "CSV Limpiador",
  shortDescription: "CSV Limpiador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-cleaner',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-cleaner.component').then((m) => m.CsvCleanerComponent),
};

export const CSV_CLEANER_FEATURE: FeatureEntry = {
  definition: CSV_CLEANER_DEFINITION,
  manifest: CSV_CLEANER_MANIFEST,
};
