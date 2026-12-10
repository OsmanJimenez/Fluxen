import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PROFILE_PICTURE_MAKER_DEFINITION: ToolDefinition = {
  "id": "profile-picture-maker",
  "name": "Profile Picture Creador",
  "shortDescription": "Profile Picture Creador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "Profile Picture Creador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "category": "social",
  "icon": "fx-social",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "profile-picture-maker",
  "operationType": "generate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "profile",
    "picture",
    "maker",
    "profile picture maker",
    "social"
  ]
};

export const PROFILE_PICTURE_MAKER_MANIFEST: FeatureManifest = {
  id: 'profile-picture-maker',
  title: "Profile Picture Creador",
  shortDescription: "Profile Picture Creador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'generator',
  route: 'tool/profile-picture-maker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./profile-picture-maker.component').then((m) => m.ProfilePictureMakerComponent),
};

export const PROFILE_PICTURE_MAKER_FEATURE: FeatureEntry = {
  definition: PROFILE_PICTURE_MAKER_DEFINITION,
  manifest: PROFILE_PICTURE_MAKER_MANIFEST,
};
