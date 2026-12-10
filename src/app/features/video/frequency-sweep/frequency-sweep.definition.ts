import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FREQUENCY_SWEEP_DEFINITION: ToolDefinition = {
  "id": "frequency-sweep",
  "name": "Frequency Sweep",
  "shortDescription": "Frequency Sweep: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Frequency Sweep: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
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
  "operationId": "frequency-sweep",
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
    "frequency",
    "sweep",
    "frequency sweep",
    "video"
  ]
};

export const FREQUENCY_SWEEP_MANIFEST: FeatureManifest = {
  id: 'frequency-sweep',
  title: "Frequency Sweep",
  shortDescription: "Frequency Sweep: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'generator',
  route: 'tool/frequency-sweep',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./frequency-sweep.component').then((m) => m.FrequencySweepComponent),
};

export const FREQUENCY_SWEEP_FEATURE: FeatureEntry = {
  definition: FREQUENCY_SWEEP_DEFINITION,
  manifest: FREQUENCY_SWEEP_MANIFEST,
};
