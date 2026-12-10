import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SUBNET_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "subnet-calculator",
  "name": "Subnet / CIDR Calculator",
  "shortDescription": "Subnet / CIDR Calculator Network, broadcast, host range and mask for any IPv4 CIDR",
  "description": "Subnet / CIDR Calculator Network, broadcast, host range and mask for any IPv4 CIDR",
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
  "operationId": "subnet-calculator",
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
    "subnet",
    "calculator",
    "subnet / cidr calculator",
    "developer"
  ]
};

export const SUBNET_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'subnet-calculator',
  title: "Subnet / CIDR Calculator",
  shortDescription: "Subnet / CIDR Calculator Network, broadcast, host range and mask for any IPv4 CIDR",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/subnet-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./subnet-calculator.component').then((m) => m.SubnetCalculatorComponent),
};

export const SUBNET_CALCULATOR_FEATURE: FeatureEntry = {
  definition: SUBNET_CALCULATOR_DEFINITION,
  manifest: SUBNET_CALCULATOR_MANIFEST,
};
