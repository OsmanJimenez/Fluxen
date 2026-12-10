import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MORSE_CODE_DEFINITION: ToolDefinition = {
  "id": "morse-code",
  "name": "Morse Code Traductor",
  "shortDescription": "Morse Code Traductor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Morse Code Traductor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "morse-code",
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
    "morse",
    "code",
    "morse code translator",
    "developer"
  ],
  "sampleInput": "FLUXEN LOCAL"
};

export const MORSE_CODE_MANIFEST: FeatureManifest = {
  id: 'morse-code',
  title: "Morse Code Traductor",
  shortDescription: "Morse Code Traductor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/morse-code',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./morse-code.component').then((m) => m.MorseCodeComponent),
};

export const MORSE_CODE_FEATURE: FeatureEntry = {
  definition: MORSE_CODE_DEFINITION,
  manifest: MORSE_CODE_MANIFEST,
};
