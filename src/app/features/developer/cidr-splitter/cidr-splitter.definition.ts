import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CIDR_SPLITTER_DEFINITION: ToolDefinition = {
  "id": "cidr-splitter",
  "name": "Subnet Divisor",
  "shortDescription": "Subnet Divisor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Subnet Divisor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "cidr-splitter",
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
    "cidr",
    "splitter",
    "subnet splitter",
    "developer"
  ]
};

export const CIDR_SPLITTER_MANIFEST: FeatureManifest = {
  id: 'cidr-splitter',
  title: "Subnet Divisor",
  shortDescription: "Subnet Divisor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/cidr-splitter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./cidr-splitter.component').then((m) => m.CidrSplitterComponent),
};

export const CIDR_SPLITTER_FEATURE: FeatureEntry = {
  definition: CIDR_SPLITTER_DEFINITION,
  manifest: CIDR_SPLITTER_MANIFEST,
};
