import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IP_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "ip-converter",
  "name": "IP Address Converter",
  "shortDescription": "IP Address Converter IPv4 as integer, hex, binary and IPv4-mapped IPv6",
  "description": "IP Address Converter IPv4 as integer, hex, binary and IPv4-mapped IPv6",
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
  "operationId": "ip-converter",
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
    "converter",
    "ip address converter",
    "developer"
  ]
};

export const IP_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'ip-converter',
  title: "IP Address Converter",
  shortDescription: "IP Address Converter IPv4 as integer, hex, binary and IPv4-mapped IPv6",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/ip-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ip-converter.component').then((m) => m.IpConverterComponent),
};

export const IP_CONVERTER_FEATURE: FeatureEntry = {
  definition: IP_CONVERTER_DEFINITION,
  manifest: IP_CONVERTER_MANIFEST,
};
