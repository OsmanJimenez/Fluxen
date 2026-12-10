import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AUDIO_CONVERT_DEFINITION: ToolDefinition = {
  "id": "audio-convert",
  "name": "Convertir audio",
  "shortDescription": "Reproduce y convierte pistas de audio entre WAV, M4A y OGG.",
  "description": "Convierte archivos MP3, WAV, FLAC, OGG o M4A localmente con reproductor integrado para original y resultado.",
  "category": "audio",
  "icon": "fx-audio",
  "inputFormats": [
    "wav",
    "mp3",
    "ogg",
    "m4a",
    "flac"
  ],
  "acceptAttribute": ".wav,.mp3,.ogg,.m4a,.flac,audio/*",
  "outputFormats": [
    "wav",
    "m4a",
    "ogg"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "mediabunny",
  "operationId": "audio-convert",
  "operationType": "convert",
  "fidelity": "lossy",
  "limitations": [
    "Convertir desde MP3/M4A a WAV no recupera frecuencias perdidas previamente.",
    "M4A/OGG requiere WebCodecs AudioEncoder; WAV funciona con Web Audio API en todos los navegadores."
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
      "label": "Formato de salida",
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
    "audio",
    "convertir",
    "mp3",
    "wav",
    "flac",
    "ogg",
    "m4a"
  ]
};

export const AUDIO_CONVERT_MANIFEST: FeatureManifest = {
  id: 'audio-convert',
  title: "Convertir audio",
  shortDescription: "Reproduce y convierte pistas de audio entre WAV, M4A y OGG.",
  category: 'audio',
  experienceKind: 'transformer',
  route: 'tool/audio-convert',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./audio-convert.component').then((m) => m.AudioConvertComponent),
};

export const AUDIO_CONVERT_FEATURE: FeatureEntry = {
  definition: AUDIO_CONVERT_DEFINITION,
  manifest: AUDIO_CONVERT_MANIFEST,
};
