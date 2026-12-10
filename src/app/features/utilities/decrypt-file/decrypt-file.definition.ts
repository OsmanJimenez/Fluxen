import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DECRYPT_FILE_DEFINITION: ToolDefinition = {
  "id": "decrypt-file",
  "name": "Decrypt File",
  "shortDescription": "Decrypt File Open a .enc file encrypted with Encrypt File",
  "description": "Decrypt File Open a .enc file encrypted with Encrypt File",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "web-crypto",
  "operationId": "decrypt-file",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [
    {
      "key": "password",
      "label": "Contraseña para descifrar",
      "type": "text",
      "defaultValue": ""
    }
  ],
  "keywords": [
    "decrypt",
    "file",
    "decrypt file",
    "utilities"
  ]
};

export const DECRYPT_FILE_MANIFEST: FeatureManifest = {
  id: 'decrypt-file',
  title: "Decrypt File",
  shortDescription: "Decrypt File Open a .enc file encrypted with Encrypt File",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/decrypt-file',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./decrypt-file.component').then((m) => m.DecryptFileComponent),
};

export const DECRYPT_FILE_FEATURE: FeatureEntry = {
  definition: DECRYPT_FILE_DEFINITION,
  manifest: DECRYPT_FILE_MANIFEST,
};
