import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MOCK_CSV_DEFINITION: ToolDefinition = {
  "id": "mock-csv",
  "name": "Datos de prueba CSV Generador",
  "shortDescription": "Datos de prueba CSV Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Datos de prueba CSV Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "category": "data",
  "icon": "fx-data",
  "archetype": "generator",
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
  "operationId": "mock-csv",
  "operationType": "generate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "mock",
    "csv",
    "mock csv generator",
    "data"
  ]
};

export const MOCK_CSV_MANIFEST: FeatureManifest = {
  id: 'mock-csv',
  title: "Datos de prueba CSV Generador",
  shortDescription: "Datos de prueba CSV Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'generator',
  route: 'tool/mock-csv',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./mock-csv.component').then((m) => m.MockCsvComponent),
};

export const MOCK_CSV_FEATURE: FeatureEntry = {
  definition: MOCK_CSV_DEFINITION,
  manifest: MOCK_CSV_MANIFEST,
};
