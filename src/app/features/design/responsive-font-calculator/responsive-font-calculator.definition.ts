import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RESPONSIVE_FONT_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "responsive-font-calculator",
  "name": "Responsive Font Calculadora",
  "shortDescription": "Responsive Font Calculadora: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Responsive Font Calculadora: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "responsive-font-calculator",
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
    "responsive",
    "font",
    "calculator",
    "responsive font calculator",
    "design"
  ]
};

export const RESPONSIVE_FONT_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'responsive-font-calculator',
  title: "Responsive Font Calculadora",
  shortDescription: "Responsive Font Calculadora: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'calculator',
  route: 'tool/responsive-font-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./responsive-font-calculator.component').then((m) => m.ResponsiveFontCalculatorComponent),
};

export const RESPONSIVE_FONT_CALCULATOR_FEATURE: FeatureEntry = {
  definition: RESPONSIVE_FONT_CALCULATOR_DEFINITION,
  manifest: RESPONSIVE_FONT_CALCULATOR_MANIFEST,
};
