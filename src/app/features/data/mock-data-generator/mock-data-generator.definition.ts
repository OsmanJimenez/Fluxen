import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MOCK_DATA_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "mock-data-generator",
  "name": "Datos de prueba Data Generador",
  "shortDescription": "Datos de prueba Data Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Datos de prueba Data Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "mock-data-generator",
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
    "data",
    "generator",
    "mock data generator",
    "data"
  ]
};

export const MOCK_DATA_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'mock-data-generator',
  title: "Datos de prueba Data Generador",
  shortDescription: "Datos de prueba Data Generador: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'generator',
  route: 'tool/mock-data-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./mock-data-generator.component').then((m) => m.MockDataGeneratorComponent),
};

export const MOCK_DATA_GENERATOR_FEATURE: FeatureEntry = {
  definition: MOCK_DATA_GENERATOR_DEFINITION,
  manifest: MOCK_DATA_GENERATOR_MANIFEST,
};
