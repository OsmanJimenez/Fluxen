import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GCD_LCM_DEFINITION: ToolDefinition = {
  "id": "gcd-lcm",
  "name": "GCD & LCM Calculadora",
  "shortDescription": "GCD & LCM Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "GCD & LCM Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "gcd-lcm",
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
    "gcd",
    "lcm",
    "gcd & lcm calculator",
    "utilities"
  ]
};

export const GCD_LCM_MANIFEST: FeatureManifest = {
  id: 'gcd-lcm',
  title: "GCD & LCM Calculadora",
  shortDescription: "GCD & LCM Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/gcd-lcm',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./gcd-lcm.component').then((m) => m.GcdLcmComponent),
};

export const GCD_LCM_FEATURE: FeatureEntry = {
  definition: GCD_LCM_DEFINITION,
  manifest: GCD_LCM_MANIFEST,
};
