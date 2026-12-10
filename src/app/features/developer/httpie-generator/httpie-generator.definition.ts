import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTTPIE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "httpie-generator",
  "name": "HTTPie Command Generador",
  "shortDescription": "HTTPie Command Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTTPie Command Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "httpie-generator",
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
    "httpie",
    "generator",
    "httpie command generator",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const HTTPIE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'httpie-generator',
  title: "HTTPie Command Generador",
  shortDescription: "HTTPie Command Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/httpie-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./httpie-generator.component').then((m) => m.HttpieGeneratorComponent),
};

export const HTTPIE_GENERATOR_FEATURE: FeatureEntry = {
  definition: HTTPIE_GENERATOR_DEFINITION,
  manifest: HTTPIE_GENERATOR_MANIFEST,
};
