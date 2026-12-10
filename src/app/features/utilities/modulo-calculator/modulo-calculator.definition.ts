import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MODULO_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "modulo-calculator",
  "name": "Módulo Calculadora",
  "shortDescription": "Módulo Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Módulo Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "modulo-calculator",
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
    "modulo",
    "calculator",
    "modulo calculator",
    "utilities"
  ]
};

export const MODULO_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'modulo-calculator',
  title: "Módulo Calculadora",
  shortDescription: "Módulo Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/modulo-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./modulo-calculator.component').then((m) => m.ModuloCalculatorComponent),
};

export const MODULO_CALCULATOR_FEATURE: FeatureEntry = {
  definition: MODULO_CALCULATOR_DEFINITION,
  manifest: MODULO_CALCULATOR_MANIFEST,
};
