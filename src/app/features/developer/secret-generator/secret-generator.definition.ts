import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SECRET_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "secret-generator",
  "name": "Clave secreta Generador",
  "shortDescription": "Clave secreta Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Clave secreta Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "web-crypto",
  "operationId": "secret-generator",
  "operationType": "generate",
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
    "secret",
    "generator",
    "secret key generator",
    "developer"
  ]
};

export const SECRET_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'secret-generator',
  title: "Clave secreta Generador",
  shortDescription: "Clave secreta Generador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/secret-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./secret-generator.component').then((m) => m.SecretGeneratorComponent),
};

export const SECRET_GENERATOR_FEATURE: FeatureEntry = {
  definition: SECRET_GENERATOR_DEFINITION,
  manifest: SECRET_GENERATOR_MANIFEST,
};
