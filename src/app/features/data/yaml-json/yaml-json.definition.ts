import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const YAML_JSON_DEFINITION: ToolDefinition = {
  "id": "yaml-json",
  "name": "YAML ⇄ JSON",
  "shortDescription": "YAML ⇄ JSON: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "YAML ⇄ JSON: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "category": "data",
  "icon": "fx-data",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".csv,.tsv,.json,.txt",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "yaml-json",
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
    "json",
    "yaml ⇄ json",
    "data"
  ],
  "sampleInput": "{\n  \"proyecto\": \"Fluxen\",\n  \"version\": \"1.0.0\",\n  \"local\": true,\n  \"herramientas\": 551\n}"
};

export const YAML_JSON_MANIFEST: FeatureManifest = {
  id: 'yaml-json',
  title: "YAML ⇄ JSON",
  shortDescription: "YAML ⇄ JSON: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/yaml-json',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./yaml-json.component').then((m) => m.YamlJsonComponent),
};

export const YAML_JSON_FEATURE: FeatureEntry = {
  definition: YAML_JSON_DEFINITION,
  manifest: YAML_JSON_MANIFEST,
};
