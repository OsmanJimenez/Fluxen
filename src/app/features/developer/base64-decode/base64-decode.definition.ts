import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BASE64_DECODE_DEFINITION: ToolDefinition = {
  "id": "base64-decode",
  "name": "Base64 Decodificador",
  "shortDescription": "Base64 Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Base64 Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "base64-decode",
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
    "base64",
    "decode",
    "base64 decoder",
    "developer"
  ],
  "sampleInput": "Rmx1eGVuIFVuaXZlcnNhbA=="
};

export const BASE64_DECODE_MANIFEST: FeatureManifest = {
  id: 'base64-decode',
  title: "Base64 Decodificador",
  shortDescription: "Base64 Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/base64-decode',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./base64-decode.component').then((m) => m.Base64DecodeComponent),
};

export const BASE64_DECODE_FEATURE: FeatureEntry = {
  definition: BASE64_DECODE_DEFINITION,
  manifest: BASE64_DECODE_MANIFEST,
};
