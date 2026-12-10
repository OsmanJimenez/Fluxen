import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JWT_INSPECT_DEFINITION: ToolDefinition = {
  "id": "jwt-inspect",
  "name": "Token Inspector",
  "shortDescription": "Token Inspector: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  "description": "Token Inspector: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  "category": "security",
  "icon": "fx-security",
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
  "operationId": "jwt-inspect",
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
    "inspect",
    "token inspector",
    "security"
  ],
  "sampleInput": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkZsdXhlbiBVc2VyIiwiaWF0IjoxNzAwMDAwMDAwfQ.signature"
};

export const JWT_INSPECT_MANIFEST: FeatureManifest = {
  id: 'jwt-inspect',
  title: "Token Inspector",
  shortDescription: "Token Inspector: protege datos y verifica integridad criptográfica con vista previa y exportación directa.",
  category: 'security',
  experienceKind: 'transformer',
  route: 'tool/jwt-inspect',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./jwt-inspect.component').then((m) => m.JwtInspectComponent),
};

export const JWT_INSPECT_FEATURE: FeatureEntry = {
  definition: JWT_INSPECT_DEFINITION,
  manifest: JWT_INSPECT_MANIFEST,
};
