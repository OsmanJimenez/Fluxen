import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIDEO_COMPRESS_DEFINITION: ToolDefinition = {
  "id": "video-compress",
  "name": "Comprimir video",
  "shortDescription": "Reduce el peso de un video ajustando resolución y bitrate con vista previa.",
  "description": "Recodifica video localmente mediante WebCodecs y reproduce el resultado para verificar calidad visual.",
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
    "mp4"
  ],
  "minFiles": 1,
  "maxFiles": 5,
  "engineId": "mediabunny",
  "operationId": "video-compress",
  "operationType": "compress",
  "fidelity": "lossy",
  "limitations": [
    "Requiere WebCodecs. Videos extensos dependen del hardware local."
  ],
  "requiredCapabilities": [
    "webCodecs"
  ],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "maxHeight",
      "label": "Resolución máxima",
      "type": "select",
      "defaultValue": "720",
      "options": [
        {
          "value": "1080",
          "label": "1080p (Full HD)"
        },
        {
          "value": "720",
          "label": "720p (HD equilibrado)"
        },
        {
          "value": "480",
          "label": "480p (Ligero)"
        }
      ]
    },
    {
      "key": "bitrateMbps",
      "label": "Bitrate objetivo (Mbps)",
      "type": "range",
      "defaultValue": 2,
      "min": 0.5,
      "max": 8,
      "step": 0.5,
      "unit": "Mbps"
    }
  ],
  "keywords": [
    "comprimir",
    "reducir",
    "video",
    "mp4",
    "tamano",
    "bitrate"
  ]
};

export const VIDEO_COMPRESS_MANIFEST: FeatureManifest = {
  id: 'video-compress',
  title: "Comprimir video",
  shortDescription: "Reduce el peso de un video ajustando resolución y bitrate con vista previa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/video-compress',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./video-compress.component').then((m) => m.VideoCompressComponent),
};

export const VIDEO_COMPRESS_FEATURE: FeatureEntry = {
  definition: VIDEO_COMPRESS_DEFINITION,
  manifest: VIDEO_COMPRESS_MANIFEST,
};
