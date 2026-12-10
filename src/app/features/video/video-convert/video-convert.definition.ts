import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_CONVERT_DEFINITION: ToolDefinition = {
  "id": "video-convert",
  "name": "Convertir video",
  "shortDescription": "Previsualiza y convierte videos entre MP4 y WebM con WebCodecs acelerado.",
  "description": "Reproduce tu video original, convierte localmente entre MP4 y WebM con Mediabunny y compara el resultado.",
  "category": "video",
  "icon": "fx-video",
  "inputFormats": [
    "mp4",
    "webm",
    "mov",
    "mkv"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/mp4,video/webm,video/quicktime",
  "outputFormats": [
    "mp4",
    "webm"
  ],
  "minFiles": 1,
  "maxFiles": 5,
  "engineId": "mediabunny",
  "operationId": "video-convert",
  "operationType": "convert",
  "fidelity": "lossy",
  "limitations": [
    "Requiere soporte de WebCodecs en el navegador (Chrome, Edge, Safari moderno)."
  ],
  "requiredCapabilities": [
    "webCodecs"
  ],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "targetFormat",
      "label": "Contenedor de salida",
      "type": "select",
      "defaultValue": "mp4",
      "options": [
        {
          "value": "mp4",
          "label": "MP4 (H.264 / AAC)"
        },
        {
          "value": "webm",
          "label": "WebM (VP9 / Opus)"
        }
      ]
    },
    {
      "key": "discardAudio",
      "label": "Eliminar pista de audio",
      "type": "boolean",
      "defaultValue": false
    }
  ],
  "keywords": [
    "video",
    "mp4",
    "webm",
    "mov",
    "mkv",
    "convertir",
    "webcodecs"
  ]
};

export const VIDEO_CONVERT_MANIFEST: FeatureManifest = {
  id: 'video-convert',
  title: "Convertir video",
  shortDescription: "Previsualiza y convierte videos entre MP4 y WebM con WebCodecs acelerado.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-convert',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./video-convert.component').then((m) => m.VideoConvertComponent),
};

export const VIDEO_CONVERT_FEATURE: FeatureEntry = {
  definition: VIDEO_CONVERT_DEFINITION,
  manifest: VIDEO_CONVERT_MANIFEST,
};
