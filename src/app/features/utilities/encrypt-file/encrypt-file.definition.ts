import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ENCRYPT_FILE_DEFINITION: ToolDefinition = {
  "id": "encrypt-file",
  "name": "Cifrar archivo",
  "shortDescription": "Protege cualquier archivo con contraseña usando AES-256-GCM local.",
  "description": "Protege cualquier archivo con contraseña usando AES-256-GCM local.",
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
  "operationId": "encrypt-file",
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
      "label": "Contraseña AES-256-GCM",
      "type": "text",
      "defaultValue": ""
    }
  ],
  "keywords": [
    "encrypt",
    "file",
    "encrypt file",
    "utilities"
  ]
};

export const ENCRYPT_FILE_MANIFEST: FeatureManifest = {
  id: 'encrypt-file',
  title: "Cifrar archivo",
  shortDescription: "Protege cualquier archivo con contraseña usando AES-256-GCM local.",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/encrypt-file',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./encrypt-file.component').then((m) => m.EncryptFileComponent),
};

export const ENCRYPT_FILE_FEATURE: FeatureEntry = {
  definition: ENCRYPT_FILE_DEFINITION,
  manifest: ENCRYPT_FILE_MANIFEST,
};
