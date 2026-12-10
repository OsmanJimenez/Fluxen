import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const YAML_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "yaml-formatter",
  "name": "YAML Formatter",
  "shortDescription": "YAML YAML Formatter Validate and format YAML, convert to JSON",
  "description": "YAML YAML Formatter Validate and format YAML, convert to JSON",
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
  "operationId": "yaml-formatter",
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
    "yaml",
    "formatter",
    "yaml formatter",
    "developer"
  ],
  "sampleInput": "proyecto: Fluxen\nprivado: true\nversion: 1.0"
};

export const YAML_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'yaml-formatter',
  title: "YAML Formatter",
  shortDescription: "YAML YAML Formatter Validate and format YAML, convert to JSON",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/yaml-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./yaml-formatter.component').then((m) => m.YamlFormatterComponent),
};

export const YAML_FORMATTER_FEATURE: FeatureEntry = {
  definition: YAML_FORMATTER_DEFINITION,
  manifest: YAML_FORMATTER_MANIFEST,
};
