import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MESH_GRADIENT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "mesh-gradient-generator",
  "name": "Mesh Gradiente Generador",
  "shortDescription": "Mesh Gradiente Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Mesh Gradiente Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "mesh-gradient-generator",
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
    "mesh",
    "gradient",
    "generator",
    "mesh gradient generator",
    "images"
  ]
};

export const MESH_GRADIENT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'mesh-gradient-generator',
  title: "Mesh Gradiente Generador",
  shortDescription: "Mesh Gradiente Generador: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'generator',
  route: 'tool/mesh-gradient-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./mesh-gradient-generator.component').then((m) => m.MeshGradientGeneratorComponent),
};

export const MESH_GRADIENT_GENERATOR_FEATURE: FeatureEntry = {
  definition: MESH_GRADIENT_GENERATOR_DEFINITION,
  manifest: MESH_GRADIENT_GENERATOR_MANIFEST,
};
