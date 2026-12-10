import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HEX_ENCODER_DEFINITION: ToolDefinition = {
  "id": "hex-encoder",
  "name": "Hex Codificador",
  "shortDescription": "Hex Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Hex Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "hex-encoder",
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
    "encoder",
    "hex encoder",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const HEX_ENCODER_MANIFEST: FeatureManifest = {
  id: 'hex-encoder',
  title: "Hex Codificador",
  shortDescription: "Hex Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/hex-encoder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./hex-encoder.component').then((m) => m.HexEncoderComponent),
};

export const HEX_ENCODER_FEATURE: FeatureEntry = {
  definition: HEX_ENCODER_DEFINITION,
  manifest: HEX_ENCODER_MANIFEST,
};
