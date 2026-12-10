import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_EXTRACT_AUDIO_DEFINITION: ToolDefinition = {
  "id": "video-extract-audio",
  "name": "Extraer audio de video",
  "shortDescription": "Separa y reproduce la pista de audio de cualquier video compatible.",
  "description": "Extrae audio a WAV, M4A u OGG localmente y continúa convirtiéndolo sin descargar.",
  "category": "audio",
  "icon": "fx-audio",
  "inputFormats": [
    "mp4",
    "webm",
    "mov",
    "mkv"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/mp4,video/webm,video/quicktime",
  "outputFormats": [
    "wav",
    "m4a",
    "ogg"
  ],
  "minFiles": 1,
  "maxFiles": 10,
  "engineId": "mediabunny",
  "operationId": "extract-audio",
  "operationType": "extract",
  "fidelity": "lossless",
  "limitations": [
    "El video debe contener una pista de audio decodificable por el navegador."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "targetFormat",
      "label": "Formato de audio",
      "type": "select",
      "defaultValue": "wav",
      "options": [
        {
          "value": "wav",
          "label": "WAV (PCM sin compresión)"
        },
        {
          "value": "m4a",
          "label": "M4A (AAC)"
        },
        {
          "value": "ogg",
          "label": "OGG (Opus)"
        }
      ]
    }
  ],
  "keywords": [
    "extraer",
    "sacar audio",
    "audio",
    "video",
    "mp4",
    "wav",
    "m4a",
    "ogg"
  ]
};

export const VIDEO_EXTRACT_AUDIO_MANIFEST: FeatureManifest = {
  id: 'video-extract-audio',
  title: "Extraer audio de video",
  shortDescription: "Separa y reproduce la pista de audio de cualquier video compatible.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/video-extract-audio',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./video-extract-audio.component').then((m) => m.VideoExtractAudioComponent),
};

export const VIDEO_EXTRACT_AUDIO_FEATURE: FeatureEntry = {
  definition: VIDEO_EXTRACT_AUDIO_DEFINITION,
  manifest: VIDEO_EXTRACT_AUDIO_MANIFEST,
};
