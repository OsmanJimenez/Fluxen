import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const STATISTICS_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "statistics-calculator",
  "name": "Statistics Calculadora",
  "shortDescription": "Statistics Calculadora: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Statistics Calculadora: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "category": "data",
  "icon": "fx-data",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".csv,.tsv,.json,.txt",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "statistics-calculator",
  "operationType": "calculate",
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
    "statistics",
    "calculator",
    "statistics calculator",
    "data"
  ]
};

export const STATISTICS_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'statistics-calculator',
  title: "Statistics Calculadora",
  shortDescription: "Statistics Calculadora: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'calculator',
  route: 'tool/statistics-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./statistics-calculator.component').then((m) => m.StatisticsCalculatorComponent),
};

export const STATISTICS_CALCULATOR_FEATURE: FeatureEntry = {
  definition: STATISTICS_CALCULATOR_DEFINITION,
  manifest: STATISTICS_CALCULATOR_MANIFEST,
};
