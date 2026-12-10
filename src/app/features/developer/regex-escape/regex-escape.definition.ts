import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REGEX_ESCAPE_DEFINITION: ToolDefinition = {
  "id": "regex-escape",
  "name": "Regex Escape",
  "shortDescription": "Regex Escape: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Regex Escape: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "regex-escape",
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
    "escape",
    "regex escape",
    "developer"
  ],
  "sampleInput": "Contacto: hola@fluxen.dev, soporte@ejemplo.com — Tel: +57 300 123 4567"
};

export const REGEX_ESCAPE_MANIFEST: FeatureManifest = {
  id: 'regex-escape',
  title: "Regex Escape",
  shortDescription: "Regex Escape: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/regex-escape',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./regex-escape.component').then((m) => m.RegexEscapeComponent),
};

export const REGEX_ESCAPE_FEATURE: FeatureEntry = {
  definition: REGEX_ESCAPE_DEFINITION,
  manifest: REGEX_ESCAPE_MANIFEST,
};
