import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LOAN_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "loan-calculator",
  "name": "Loan Calculator",
  "shortDescription": "Loan Calculator Monthly payment, total interest and amortization",
  "description": "Loan Calculator Monthly payment, total interest and amortization",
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
  "operationId": "loan-calculator",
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
    "loan",
    "calculator",
    "loan calculator",
    "utilities"
  ]
};

export const LOAN_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'loan-calculator',
  title: "Loan Calculator",
  shortDescription: "Loan Calculator Monthly payment, total interest and amortization",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/loan-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./loan-calculator.component').then((m) => m.LoanCalculatorComponent),
};

export const LOAN_CALCULATOR_FEATURE: FeatureEntry = {
  definition: LOAN_CALCULATOR_DEFINITION,
  manifest: LOAN_CALCULATOR_MANIFEST,
};
