import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_MISSING_DEFINITION: ToolDefinition = {
  "id": "csv-missing",
  "name": "Missing Value Analizador",
  "shortDescription": "Missing Value Analizador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Missing Value Analizador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-missing",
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
    "missing",
    "missing value analyzer",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_MISSING_MANIFEST: FeatureManifest = {
  id: 'csv-missing',
  title: "Missing Value Analizador",
  shortDescription: "Missing Value Analizador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-missing',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-missing.component').then((m) => m.CsvMissingComponent),
};

export const CSV_MISSING_FEATURE: FeatureEntry = {
  definition: CSV_MISSING_DEFINITION,
  manifest: CSV_MISSING_MANIFEST,
};
