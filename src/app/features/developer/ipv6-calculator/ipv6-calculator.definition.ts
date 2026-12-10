import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IPV6_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "ipv6-calculator",
  "name": "IPv6 Calculator",
  "shortDescription": "IPv6 Calculator Compress, expand and analyse IPv6 addresses and prefixes",
  "description": "IPv6 Calculator Compress, expand and analyse IPv6 addresses and prefixes",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "ipv6-calculator",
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
    "ipv6",
    "calculator",
    "ipv6 calculator",
    "developer"
  ]
};

export const IPV6_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'ipv6-calculator',
  title: "IPv6 Calculator",
  shortDescription: "IPv6 Calculator Compress, expand and analyse IPv6 addresses and prefixes",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/ipv6-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ipv6-calculator.component').then((m) => m.Ipv6CalculatorComponent),
};

export const IPV6_CALCULATOR_FEATURE: FeatureEntry = {
  definition: IPV6_CALCULATOR_DEFINITION,
  manifest: IPV6_CALCULATOR_MANIFEST,
};
