import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GIF_MAKER_MEDIA_DEFINITION: ToolDefinition = {
  "id": "gif-maker-media",
  "name": "Imágenes a GIF",
  "shortDescription": "Imágenes a GIF: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "description": "Imágenes a GIF: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  "category": "video",
  "icon": "fx-video",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": ".mp4,.webm,.mov,.mkv,video/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "mediabunny",
  "operationId": "gif-maker-media",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "La codificación de GIF animado desde video requiere un codificador GIF dedicado."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "gif",
    "maker",
    "media",
    "images to gif",
    "video"
  ]
};

export const GIF_MAKER_MEDIA_MANIFEST: FeatureManifest = {
  id: 'gif-maker-media',
  title: "Imágenes a GIF",
  shortDescription: "Imágenes a GIF: edita, recorta y convierte archivos de video con vista previa y exportación directa.",
  category: 'video',
  experienceKind: 'transformer',
  route: 'tool/gif-maker-media',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./gif-maker-media.component').then((m) => m.GifMakerMediaComponent),
};

export const GIF_MAKER_MEDIA_FEATURE: FeatureEntry = {
  definition: GIF_MAKER_MEDIA_DEFINITION,
  manifest: GIF_MAKER_MEDIA_MANIFEST,
};
