import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JWT_DECODER_DEFINITION: ToolDefinition = {
  "id": "jwt-decoder",
  "name": "JWT Decoder",
  "shortDescription": "JWT Decoder 100% local en tu navegador sin subir datos a servidores.",
  "description": "JWT Decoder 100% local en tu navegador sin subir datos a servidores.",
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
  "engineId": "web-crypto",
  "operationId": "jwt-decoder",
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
    "jwt",
    "decoder",
    "jwt decoder",
    "developer"
  ],
  "sampleInput": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkZsdXhlbiBVc2VyIiwiaWF0IjoxNzAwMDAwMDAwfQ.signature"
};

export const JWT_DECODER_MANIFEST: FeatureManifest = {
  id: 'jwt-decoder',
  title: "JWT Decoder",
  shortDescription: "JWT Decoder 100% local en tu navegador sin subir datos a servidores.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/jwt-decoder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./jwt-decoder.component').then((m) => m.JwtDecoderComponent),
};

export const JWT_DECODER_FEATURE: FeatureEntry = {
  definition: JWT_DECODER_DEFINITION,
  manifest: JWT_DECODER_MANIFEST,
};
