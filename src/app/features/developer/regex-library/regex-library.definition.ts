import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REGEX_LIBRARY_DEFINITION: ToolDefinition = {
  "id": "regex-library",
  "name": "Regex Patrones",
  "shortDescription": "Regex Patrones: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Regex Patrones: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "regex-library",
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
    "library",
    "regex patterns",
    "developer"
  ],
  "sampleInput": "Contacto: hola@fluxen.dev, soporte@ejemplo.com — Tel: +57 300 123 4567"
};

export const REGEX_LIBRARY_MANIFEST: FeatureManifest = {
  id: 'regex-library',
  title: "Regex Patrones",
  shortDescription: "Regex Patrones: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/regex-library',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./regex-library.component').then((m) => m.RegexLibraryComponent),
};

export const REGEX_LIBRARY_FEATURE: FeatureEntry = {
  definition: REGEX_LIBRARY_DEFINITION,
  manifest: REGEX_LIBRARY_MANIFEST,
};
