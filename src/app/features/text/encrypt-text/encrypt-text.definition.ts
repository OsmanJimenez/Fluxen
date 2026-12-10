import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ENCRYPT_TEXT_DEFINITION: ToolDefinition = {
  "id": "encrypt-text",
  "name": "Encrypt Text",
  "shortDescription": "Text Encrypt Text Turn a message into password-protected Base64",
  "description": "Text Encrypt Text Turn a message into password-protected Base64",
  "category": "text",
  "icon": "fx-text",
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
  "operationId": "encrypt-text",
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
    "encrypt",
    "text",
    "encrypt text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const ENCRYPT_TEXT_MANIFEST: FeatureManifest = {
  id: 'encrypt-text',
  title: "Encrypt Text",
  shortDescription: "Text Encrypt Text Turn a message into password-protected Base64",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/encrypt-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./encrypt-text.component').then((m) => m.EncryptTextComponent),
};

export const ENCRYPT_TEXT_FEATURE: FeatureEntry = {
  definition: ENCRYPT_TEXT_DEFINITION,
  manifest: ENCRYPT_TEXT_MANIFEST,
};
