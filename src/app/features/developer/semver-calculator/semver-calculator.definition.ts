import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SEMVER_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "semver-calculator",
  "name": "SemVer Calculator",
  "shortDescription": "SemVer Calculator Parse, compare and bump versions; check npm ranges",
  "description": "SemVer Calculator Parse, compare and bump versions; check npm ranges",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "semver-calculator",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "semver",
    "calculator",
    "semver calculator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SEMVER_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'semver-calculator',
  title: "SemVer Calculator",
  shortDescription: "SemVer Calculator Parse, compare and bump versions; check npm ranges",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/semver-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./semver-calculator.component').then((m) => m.SemverCalculatorComponent),
};

export const SEMVER_CALCULATOR_FEATURE: FeatureEntry = {
  definition: SEMVER_CALCULATOR_DEFINITION,
  manifest: SEMVER_CALCULATOR_MANIFEST,
};
