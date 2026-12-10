import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const URL_CLEANER_DEFINITION: ToolDefinition = {
  "id": "url-cleaner",
  "name": "URL Limpiador",
  "shortDescription": "URL Limpiador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "URL Limpiador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "url-cleaner",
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
    "url",
    "cleaner",
    "url cleaner",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const URL_CLEANER_MANIFEST: FeatureManifest = {
  id: 'url-cleaner',
  title: "URL Limpiador",
  shortDescription: "URL Limpiador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/url-cleaner',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./url-cleaner.component').then((m) => m.UrlCleanerComponent),
};

export const URL_CLEANER_FEATURE: FeatureEntry = {
  definition: URL_CLEANER_DEFINITION,
  manifest: URL_CLEANER_MANIFEST,
};
