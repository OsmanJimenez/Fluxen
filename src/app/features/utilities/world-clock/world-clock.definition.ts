import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WORLD_CLOCK_DEFINITION: ToolDefinition = {
  "id": "world-clock",
  "name": "Reloj mundial",
  "shortDescription": "Consulta la hora actual en las principales ciudades y zonas horarias.",
  "description": "Consulta la hora actual en las principales ciudades y zonas horarias.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "world-clock",
  "operationType": "calculate",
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
    "world",
    "clock",
    "world clock",
    "utilities"
  ]
};

export const WORLD_CLOCK_MANIFEST: FeatureManifest = {
  id: 'world-clock',
  title: "Reloj mundial",
  shortDescription: "Consulta la hora actual en las principales ciudades y zonas horarias.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/world-clock',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./world-clock.component').then((m) => m.WorldClockComponent),
};

export const WORLD_CLOCK_FEATURE: FeatureEntry = {
  definition: WORLD_CLOCK_DEFINITION,
  manifest: WORLD_CLOCK_MANIFEST,
};
