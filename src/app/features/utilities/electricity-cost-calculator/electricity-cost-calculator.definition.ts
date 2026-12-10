import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ELECTRICITY_COST_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "electricity-cost-calculator",
  "name": "Costo eléctrico Calculadora",
  "shortDescription": "Costo eléctrico Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Costo eléctrico Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "electricity-cost-calculator",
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
    "electricity",
    "cost",
    "calculator",
    "electricity cost calculator",
    "utilities"
  ]
};

export const ELECTRICITY_COST_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'electricity-cost-calculator',
  title: "Costo eléctrico Calculadora",
  shortDescription: "Costo eléctrico Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/electricity-cost-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./electricity-cost-calculator.component').then((m) => m.ElectricityCostCalculatorComponent),
};

export const ELECTRICITY_COST_CALCULATOR_FEATURE: FeatureEntry = {
  definition: ELECTRICITY_COST_CALCULATOR_DEFINITION,
  manifest: ELECTRICITY_COST_CALCULATOR_MANIFEST,
};
