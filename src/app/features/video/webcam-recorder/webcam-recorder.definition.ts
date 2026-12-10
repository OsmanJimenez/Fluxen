import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WEBCAM_RECORDER_DEFINITION: ToolDefinition = {
  "id": "webcam-recorder",
  "name": "Cámara web Grabador",
  "shortDescription": "Cámara web Grabador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Cámara web Grabador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "category": "video",
  "icon": "fx-video",
  "archetype": "recorder",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "media-capture",
  "operationId": "webcam-recorder",
  "operationType": "record",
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
    "webcam",
    "recorder",
    "webcam recorder",
    "video"
  ]
};

export const WEBCAM_RECORDER_MANIFEST: FeatureManifest = {
  id: 'webcam-recorder',
  title: "Cámara web Grabador",
  shortDescription: "Cámara web Grabador: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'capturer',
  route: 'tool/webcam-recorder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./webcam-recorder.component').then((m) => m.WebcamRecorderComponent),
};

export const WEBCAM_RECORDER_FEATURE: FeatureEntry = {
  definition: WEBCAM_RECORDER_DEFINITION,
  manifest: WEBCAM_RECORDER_MANIFEST,
};
