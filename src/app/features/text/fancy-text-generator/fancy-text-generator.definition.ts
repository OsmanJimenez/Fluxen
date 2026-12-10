import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FANCY_TEXT_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "fancy-text-generator",
  "name": "Decorativo Texto Generador",
  "shortDescription": "Decorativo Texto Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Decorativo Texto Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "category": "text",
  "icon": "fx-text",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "fancy-text-generator",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "fancy",
    "text",
    "generator",
    "fancy text generator",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const FANCY_TEXT_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'fancy-text-generator',
  title: "Decorativo Texto Generador",
  shortDescription: "Decorativo Texto Generador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/fancy-text-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./fancy-text-generator.component').then((m) => m.FancyTextGeneratorComponent),
};

export const FANCY_TEXT_GENERATOR_FEATURE: FeatureEntry = {
  definition: FANCY_TEXT_GENERATOR_DEFINITION,
  manifest: FANCY_TEXT_GENERATOR_MANIFEST,
};
