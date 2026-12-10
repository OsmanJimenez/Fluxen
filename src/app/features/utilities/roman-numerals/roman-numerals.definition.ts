import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ROMAN_NUMERALS_DEFINITION: ToolDefinition = {
  "id": "roman-numerals",
  "name": "Roman Numeral Conversor",
  "shortDescription": "Roman Numeral Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Roman Numeral Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "roman-numerals",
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
    "roman",
    "numerals",
    "roman numeral converter",
    "utilities"
  ]
};

export const ROMAN_NUMERALS_MANIFEST: FeatureManifest = {
  id: 'roman-numerals',
  title: "Roman Numeral Conversor",
  shortDescription: "Roman Numeral Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/roman-numerals',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./roman-numerals.component').then((m) => m.RomanNumeralsComponent),
};

export const ROMAN_NUMERALS_FEATURE: FeatureEntry = {
  definition: ROMAN_NUMERALS_DEFINITION,
  manifest: ROMAN_NUMERALS_MANIFEST,
};
