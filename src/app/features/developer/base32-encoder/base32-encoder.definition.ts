import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BASE32_ENCODER_DEFINITION: ToolDefinition = {
  "id": "base32-encoder",
  "name": "Base32 Encode / Decode",
  "shortDescription": "Base32 Encode / Decode: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Base32 Encode / Decode: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "base32-encoder",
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
    "base32",
    "encoder",
    "base32 encode / decode",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const BASE32_ENCODER_MANIFEST: FeatureManifest = {
  id: 'base32-encoder',
  title: "Base32 Encode / Decode",
  shortDescription: "Base32 Encode / Decode: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/base32-encoder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./base32-encoder.component').then((m) => m.Base32EncoderComponent),
};

export const BASE32_ENCODER_FEATURE: FeatureEntry = {
  definition: BASE32_ENCODER_DEFINITION,
  manifest: BASE32_ENCODER_MANIFEST,
};
