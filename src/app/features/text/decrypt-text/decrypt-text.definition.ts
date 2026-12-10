import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DECRYPT_TEXT_DEFINITION: ToolDefinition = {
  "id": "decrypt-text",
  "name": "Descifrar texto",
  "shortDescription": "Recupera el mensaje original de un texto cifrado con Fluxen.",
  "description": "Recupera el mensaje original de un texto cifrado con Fluxen.",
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
  "operationId": "decrypt-text",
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
    "decrypt",
    "text",
    "decrypt text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const DECRYPT_TEXT_MANIFEST: FeatureManifest = {
  id: 'decrypt-text',
  title: "Descifrar texto",
  shortDescription: "Recupera el mensaje original de un texto cifrado con Fluxen.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/decrypt-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./decrypt-text.component').then((m) => m.DecryptTextComponent),
};

export const DECRYPT_TEXT_FEATURE: FeatureEntry = {
  definition: DECRYPT_TEXT_DEFINITION,
  manifest: DECRYPT_TEXT_MANIFEST,
};
