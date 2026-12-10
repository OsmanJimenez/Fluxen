import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ROI_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "roi-calculator",
  "name": "ROI Calculadora",
  "shortDescription": "ROI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "ROI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "roi-calculator",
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
    "roi",
    "calculator",
    "roi calculator",
    "utilities"
  ]
};

export const ROI_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'roi-calculator',
  title: "ROI Calculadora",
  shortDescription: "ROI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/roi-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./roi-calculator.component').then((m) => m.RoiCalculatorComponent),
};

export const ROI_CALCULATOR_FEATURE: FeatureEntry = {
  definition: ROI_CALCULATOR_DEFINITION,
  manifest: ROI_CALCULATOR_MANIFEST,
};
