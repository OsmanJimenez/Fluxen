import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FILM_GRAIN_DEFINITION: ToolDefinition = {
  "id": "film-grain",
  "name": "Film Grain",
  "shortDescription": "Film Grain: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Film Grain: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "file-workspace",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "film-grain",
  "operationType": "transform",
  "fidelity": "lossy",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [
    {
      "key": "intensity",
      "label": "Grano fotográfico",
      "type": "range",
      "defaultValue": 32,
      "min": 5,
      "max": 90,
      "step": 5
    }
  ],
  "keywords": [
    "film",
    "grain",
    "film grain",
    "images"
  ]
};

export const FILM_GRAIN_MANIFEST: FeatureManifest = {
  id: 'film-grain',
  title: "Film Grain",
  shortDescription: "Film Grain: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/film-grain',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./film-grain.component').then((m) => m.FilmGrainComponent),
};

export const FILM_GRAIN_FEATURE: FeatureEntry = {
  definition: FILM_GRAIN_DEFINITION,
  manifest: FILM_GRAIN_MANIFEST,
};
