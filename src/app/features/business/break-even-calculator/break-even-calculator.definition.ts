import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BREAK_EVEN_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "break-even-calculator",
  "name": "Break-even Calculator",
  "shortDescription": "Break-even Calculator Units and revenue needed to cover costs",
  "description": "Break-even Calculator Units and revenue needed to cover costs",
  "category": "business",
  "icon": "fx-business",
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
  "operationId": "break-even-calculator",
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
    "break",
    "even",
    "calculator",
    "break-even calculator",
    "business"
  ]
};

export const BREAK_EVEN_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'break-even-calculator',
  title: "Break-even Calculator",
  shortDescription: "Break-even Calculator Units and revenue needed to cover costs",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/break-even-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./break-even-calculator.component').then((m) => m.BreakEvenCalculatorComponent),
};

export const BREAK_EVEN_CALCULATOR_FEATURE: FeatureEntry = {
  definition: BREAK_EVEN_CALCULATOR_DEFINITION,
  manifest: BREAK_EVEN_CALCULATOR_MANIFEST,
};
