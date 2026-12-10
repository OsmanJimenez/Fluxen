import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RULE_OF_72_DEFINITION: ToolDefinition = {
  "id": "rule-of-72",
  "name": "Regla del 72",
  "shortDescription": "Regla del 72: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Regla del 72: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "rule-of-72",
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
    "rule",
    "of",
    "72",
    "rule of 72",
    "utilities"
  ]
};

export const RULE_OF_72_MANIFEST: FeatureManifest = {
  id: 'rule-of-72',
  title: "Regla del 72",
  shortDescription: "Regla del 72: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/rule-of-72',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./rule-of-72.component').then((m) => m.RuleOf72Component),
};

export const RULE_OF_72_FEATURE: FeatureEntry = {
  definition: RULE_OF_72_DEFINITION,
  manifest: RULE_OF_72_MANIFEST,
};
