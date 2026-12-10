import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_ANALYZER_DEFINITION: ToolDefinition = {
  "id": "csv-analyzer",
  "name": "CSV Analizador",
  "shortDescription": "CSV Analizador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "CSV Analizador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "csv-analyzer",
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
    "analyzer",
    "csv analyzer",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_ANALYZER_MANIFEST: FeatureManifest = {
  id: 'csv-analyzer',
  title: "CSV Analizador",
  shortDescription: "CSV Analizador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-analyzer',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-analyzer.component').then((m) => m.CsvAnalyzerComponent),
};

export const CSV_ANALYZER_FEATURE: FeatureEntry = {
  definition: CSV_ANALYZER_DEFINITION,
  manifest: CSV_ANALYZER_MANIFEST,
};
