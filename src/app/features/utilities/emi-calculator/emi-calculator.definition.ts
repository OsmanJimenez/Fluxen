import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EMI_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "emi-calculator",
  "name": "EMI Calculadora",
  "shortDescription": "EMI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "EMI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "emi-calculator",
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
    "emi",
    "calculator",
    "emi calculator",
    "utilities"
  ]
};

export const EMI_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'emi-calculator',
  title: "EMI Calculadora",
  shortDescription: "EMI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/emi-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./emi-calculator.component').then((m) => m.EmiCalculatorComponent),
};

export const EMI_CALCULATOR_FEATURE: FeatureEntry = {
  definition: EMI_CALCULATOR_DEFINITION,
  manifest: EMI_CALCULATOR_MANIFEST,
};
