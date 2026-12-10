import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REGEX_TESTER_DEFINITION: ToolDefinition = {
  "id": "regex-tester",
  "name": "Probador de Regex",
  "shortDescription": "Valida expresiones regulares en vivo mostrando coincidencias y grupos.",
  "description": "Valida expresiones regulares en vivo mostrando coincidencias y grupos.",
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
  "operationId": "regex-tester",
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
    "regex",
    "tester",
    "regex tester",
    "developer"
  ],
  "sampleInput": "Contacto: hola@fluxen.dev, soporte@ejemplo.com — Tel: +57 300 123 4567"
};

export const REGEX_TESTER_MANIFEST: FeatureManifest = {
  id: 'regex-tester',
  title: "Probador de Regex",
  shortDescription: "Valida expresiones regulares en vivo mostrando coincidencias y grupos.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/regex-tester',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./regex-tester.component').then((m) => m.RegexTesterComponent),
};

export const REGEX_TESTER_FEATURE: FeatureEntry = {
  definition: REGEX_TESTER_DEFINITION,
  manifest: REGEX_TESTER_MANIFEST,
};
