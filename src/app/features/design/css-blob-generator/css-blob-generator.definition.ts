import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSS_BLOB_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "css-blob-generator",
  "name": "CSS Blob Generador",
  "shortDescription": "CSS Blob Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "CSS Blob Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "category": "design",
  "icon": "fx-design",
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
  "operationId": "css-blob-generator",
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
    "css",
    "blob",
    "generator",
    "css blob generator",
    "design"
  ]
};

export const CSS_BLOB_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'css-blob-generator',
  title: "CSS Blob Generador",
  shortDescription: "CSS Blob Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/css-blob-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./css-blob-generator.component').then((m) => m.CssBlobGeneratorComponent),
};

export const CSS_BLOB_GENERATOR_FEATURE: FeatureEntry = {
  definition: CSS_BLOB_GENERATOR_DEFINITION,
  manifest: CSS_BLOB_GENERATOR_MANIFEST,
};
