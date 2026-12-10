import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PALETTE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "palette-generator",
  "name": "Paleta Generador",
  "shortDescription": "Paleta Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Paleta Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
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
  "operationId": "palette-generator",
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
    "palette",
    "generator",
    "palette generator",
    "design"
  ]
};

export const PALETTE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'palette-generator',
  title: "Paleta Generador",
  shortDescription: "Paleta Generador: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/palette-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./palette-generator.component').then((m) => m.PaletteGeneratorComponent),
};

export const PALETTE_GENERATOR_FEATURE: FeatureEntry = {
  definition: PALETTE_GENERATOR_DEFINITION,
  manifest: PALETTE_GENERATOR_MANIFEST,
};
