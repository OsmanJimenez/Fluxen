import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PRIME_CHECKER_DEFINITION: ToolDefinition = {
  "id": "prime-checker",
  "name": "Prime Number Checker",
  "shortDescription": "Prime Number Checker Is it prime? Prime factorization and the next prime",
  "description": "Prime Number Checker Is it prime? Prime factorization and the next prime",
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
  "operationId": "prime-checker",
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
    "prime",
    "checker",
    "prime number checker",
    "utilities"
  ]
};

export const PRIME_CHECKER_MANIFEST: FeatureManifest = {
  id: 'prime-checker',
  title: "Prime Number Checker",
  shortDescription: "Prime Number Checker Is it prime? Prime factorization and the next prime",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/prime-checker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./prime-checker.component').then((m) => m.PrimeCheckerComponent),
};

export const PRIME_CHECKER_FEATURE: FeatureEntry = {
  definition: PRIME_CHECKER_DEFINITION,
  manifest: PRIME_CHECKER_MANIFEST,
};
