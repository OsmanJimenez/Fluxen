import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SCIENTIFIC_CALCULATOR_PRO_DEFINITION: ToolDefinition = {
  "id": "scientific-calculator-pro",
  "name": "Scientific Calculator Pro",
  "shortDescription": "Scientific Calculator Pro 100% local en tu navegador sin subir datos a servidores.",
  "description": "Scientific Calculator Pro 100% local en tu navegador sin subir datos a servidores.",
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
  "operationId": "scientific-calculator-pro",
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
    "pro",
    "scientific calculator pro",
    "utilities"
  ]
};

export const SCIENTIFIC_CALCULATOR_PRO_MANIFEST: FeatureManifest = {
  id: 'scientific-calculator-pro',
  title: "Scientific Calculator Pro",
  shortDescription: "Scientific Calculator Pro 100% local en tu navegador sin subir datos a servidores.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/scientific-calculator-pro',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./scientific-calculator-pro.component').then((m) => m.ScientificCalculatorProComponent),
};

export const SCIENTIFIC_CALCULATOR_PRO_FEATURE: FeatureEntry = {
  definition: SCIENTIFIC_CALCULATOR_PRO_DEFINITION,
  manifest: SCIENTIFIC_CALCULATOR_PRO_MANIFEST,
};
