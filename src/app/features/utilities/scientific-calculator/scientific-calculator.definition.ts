import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SCIENTIFIC_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "scientific-calculator",
  "name": "Calculadora científica",
  "shortDescription": "Evalúa expresiones matemáticas con trigonometría, logaritmos y factoriales.",
  "description": "Evalúa expresiones matemáticas con trigonometría, logaritmos y factoriales.",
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
  "operationId": "scientific-calculator",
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
    "scientific",
    "calculator",
    "scientific calculator",
    "utilities"
  ]
};

export const SCIENTIFIC_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'scientific-calculator',
  title: "Calculadora científica",
  shortDescription: "Evalúa expresiones matemáticas con trigonometría, logaritmos y factoriales.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/scientific-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./scientific-calculator.component').then((m) => m.ScientificCalculatorComponent),
};

export const SCIENTIFIC_CALCULATOR_FEATURE: FeatureEntry = {
  definition: SCIENTIFIC_CALCULATOR_DEFINITION,
  manifest: SCIENTIFIC_CALCULATOR_MANIFEST,
};
