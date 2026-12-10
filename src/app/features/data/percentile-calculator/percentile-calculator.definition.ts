import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PERCENTILE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "percentile-calculator",
  "name": "Percentile Calculadora",
  "shortDescription": "Percentile Calculadora: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "Percentile Calculadora: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "percentile-calculator",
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
    "percentile",
    "calculator",
    "percentile calculator",
    "data"
  ]
};

export const PERCENTILE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'percentile-calculator',
  title: "Percentile Calculadora",
  shortDescription: "Percentile Calculadora: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'calculator',
  route: 'tool/percentile-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./percentile-calculator.component').then((m) => m.PercentileCalculatorComponent),
};

export const PERCENTILE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: PERCENTILE_CALCULATOR_DEFINITION,
  manifest: PERCENTILE_CALCULATOR_MANIFEST,
};
