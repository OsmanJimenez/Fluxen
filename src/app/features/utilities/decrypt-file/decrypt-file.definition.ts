import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DECRYPT_FILE_DEFINITION: ToolDefinition = {
  "id": "decrypt-file",
  "name": "Descifrar archivo",
  "shortDescription": "Abre archivos .enc cifrados con Fluxen verificando su integridad.",
  "description": "Abre archivos .enc cifrados con Fluxen verificando su integridad.",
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
  title: "Descifrar archivo",
  shortDescription: "Abre archivos .enc cifrados con Fluxen verificando su integridad.",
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
