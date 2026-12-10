import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DTMF_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "dtmf-generator",
  "name": "DTMF Tone Generador",
  "shortDescription": "DTMF Tone Generador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "DTMF Tone Generador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "category": "video",
  "icon": "fx-video",
  "archetype": "audio-synth",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "web-audio",
  "operationId": "dtmf-generator",
  "operationType": "generate",
  "fidelity": "lossy",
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
    "dtmf",
    "generator",
    "dtmf tone generator",
    "video"
  ]
};

export const DTMF_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'dtmf-generator',
  title: "DTMF Tone Generador",
  shortDescription: "DTMF Tone Generador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'generator',
  route: 'tool/dtmf-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./dtmf-generator.component').then((m) => m.DtmfGeneratorComponent),
};

export const DTMF_GENERATOR_FEATURE: FeatureEntry = {
  definition: DTMF_GENERATOR_DEFINITION,
  manifest: DTMF_GENERATOR_MANIFEST,
};
