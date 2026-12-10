import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SPACING_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "spacing-calculator",
  "name": "Spacing Calculadora",
  "shortDescription": "Spacing Calculadora: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Spacing Calculadora: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "category": "design",
  "icon": "fx-design",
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
  "operationId": "spacing-calculator",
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
    "spacing",
    "calculator",
    "spacing calculator",
    "design"
  ]
};

export const SPACING_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'spacing-calculator',
  title: "Spacing Calculadora",
  shortDescription: "Spacing Calculadora: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'calculator',
  route: 'tool/spacing-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./spacing-calculator.component').then((m) => m.SpacingCalculatorComponent),
};

export const SPACING_CALCULATOR_FEATURE: FeatureEntry = {
  definition: SPACING_CALCULATOR_DEFINITION,
  manifest: SPACING_CALCULATOR_MANIFEST,
};
