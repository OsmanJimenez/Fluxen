import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SAVINGS_GOAL_DEFINITION: ToolDefinition = {
  "id": "savings-goal",
  "name": "Savings Goal Calculator",
  "shortDescription": "Savings Goal Calculator How long until you reach a savings target",
  "description": "Savings Goal Calculator How long until you reach a savings target",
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
  "operationId": "savings-goal",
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
    "savings",
    "goal",
    "savings goal calculator",
    "utilities"
  ]
};

export const SAVINGS_GOAL_MANIFEST: FeatureManifest = {
  id: 'savings-goal',
  title: "Savings Goal Calculator",
  shortDescription: "Savings Goal Calculator How long until you reach a savings target",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/savings-goal',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./savings-goal.component').then((m) => m.SavingsGoalComponent),
};

export const SAVINGS_GOAL_FEATURE: FeatureEntry = {
  definition: SAVINGS_GOAL_DEFINITION,
  manifest: SAVINGS_GOAL_MANIFEST,
};
