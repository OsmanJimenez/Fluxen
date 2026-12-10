import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DISCOUNT_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "discount-calculator",
  "name": "Descuento Calculadora",
  "shortDescription": "Descuento Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Descuento Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "discount-calculator",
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
    "discount",
    "calculator",
    "discount calculator",
    "utilities"
  ]
};

export const DISCOUNT_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'discount-calculator',
  title: "Descuento Calculadora",
  shortDescription: "Descuento Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/discount-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./discount-calculator.component').then((m) => m.DiscountCalculatorComponent),
};

export const DISCOUNT_CALCULATOR_FEATURE: FeatureEntry = {
  definition: DISCOUNT_CALCULATOR_DEFINITION,
  manifest: DISCOUNT_CALCULATOR_MANIFEST,
};
