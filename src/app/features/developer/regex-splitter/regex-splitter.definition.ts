import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REGEX_SPLITTER_DEFINITION: ToolDefinition = {
  "id": "regex-splitter",
  "name": "Regex Divisor",
  "shortDescription": "Regex Divisor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Regex Divisor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "regex-splitter",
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
    "splitter",
    "regex splitter",
    "developer"
  ],
  "sampleInput": "Contacto: hola@fluxen.dev, soporte@ejemplo.com — Tel: +57 300 123 4567"
};

export const REGEX_SPLITTER_MANIFEST: FeatureManifest = {
  id: 'regex-splitter',
  title: "Regex Divisor",
  shortDescription: "Regex Divisor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/regex-splitter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./regex-splitter.component').then((m) => m.RegexSplitterComponent),
};

export const REGEX_SPLITTER_FEATURE: FeatureEntry = {
  definition: REGEX_SPLITTER_DEFINITION,
  manifest: REGEX_SPLITTER_MANIFEST,
};
