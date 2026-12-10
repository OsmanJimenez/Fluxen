import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IP_RANGE_TO_CIDR_DEFINITION: ToolDefinition = {
  "id": "ip-range-to-cidr",
  "name": "IP Range a CIDR",
  "shortDescription": "IP Range a CIDR: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "IP Range a CIDR: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "ip-range-to-cidr",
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
    "ip",
    "range",
    "to",
    "cidr",
    "ip range to cidr",
    "developer"
  ]
};

export const IP_RANGE_TO_CIDR_MANIFEST: FeatureManifest = {
  id: 'ip-range-to-cidr',
  title: "IP Range a CIDR",
  shortDescription: "IP Range a CIDR: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/ip-range-to-cidr',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ip-range-to-cidr.component').then((m) => m.IpRangeToCidrComponent),
};

export const IP_RANGE_TO_CIDR_FEATURE: FeatureEntry = {
  definition: IP_RANGE_TO_CIDR_DEFINITION,
  manifest: IP_RANGE_TO_CIDR_MANIFEST,
};
