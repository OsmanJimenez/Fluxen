import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HEX_DECODER_DEFINITION: ToolDefinition = {
  "id": "hex-decoder",
  "name": "Hex Decodificador",
  "shortDescription": "Hex Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Hex Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "hex-decoder",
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
    "hex",
    "decoder",
    "hex decoder",
    "developer"
  ],
  "sampleInput": "46 6c 75 78 65 6e"
};

export const HEX_DECODER_MANIFEST: FeatureManifest = {
  id: 'hex-decoder',
  title: "Hex Decodificador",
  shortDescription: "Hex Decodificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/hex-decoder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./hex-decoder.component').then((m) => m.HexDecoderComponent),
};

export const HEX_DECODER_FEATURE: FeatureEntry = {
  definition: HEX_DECODER_DEFINITION,
  manifest: HEX_DECODER_MANIFEST,
};
