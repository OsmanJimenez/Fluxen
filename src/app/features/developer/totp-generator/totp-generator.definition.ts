import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TOTP_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "totp-generator",
  "name": "2FA Code Generator (TOTP)",
  "shortDescription": "2FA Code Generator (TOTP) Live authenticator codes from a secret or otpauth:// link, plus setup QR codes",
  "description": "2FA Code Generator (TOTP) Live authenticator codes from a secret or otpauth:// link, plus setup QR codes",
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
  "operationId": "totp-generator",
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
    "totp",
    "generator",
    "2fa code generator (totp)",
    "developer"
  ]
};

export const TOTP_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'totp-generator',
  title: "2FA Code Generator (TOTP)",
  shortDescription: "2FA Code Generator (TOTP) Live authenticator codes from a secret or otpauth:// link, plus setup QR codes",
  category: 'developer',
  experienceKind: 'generator',
  route: 'tool/totp-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./totp-generator.component').then((m) => m.TotpGeneratorComponent),
};

export const TOTP_GENERATOR_FEATURE: FeatureEntry = {
  definition: TOTP_GENERATOR_DEFINITION,
  manifest: TOTP_GENERATOR_MANIFEST,
};
