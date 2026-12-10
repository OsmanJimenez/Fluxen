import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SUBNET_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "subnet-calculator",
  "name": "Calculadora de subredes CIDR",
  "shortDescription": "Calcula red, máscara, broadcast y rango de hosts para cualquier bloque IPv4.",
  "description": "Calcula red, máscara, broadcast y rango de hosts para cualquier bloque IPv4.",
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
  title: "Calculadora de subredes CIDR",
  shortDescription: "Calcula red, máscara, broadcast y rango de hosts para cualquier bloque IPv4.",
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
