import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UTM_CLEANER_DEFINITION: ToolDefinition = {
  "id": "utm-cleaner",
  "name": "UTM Limpiador",
  "shortDescription": "UTM Limpiador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "UTM Limpiador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "utm-cleaner",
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
    "utm",
    "cleaner",
    "utm cleaner",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const UTM_CLEANER_MANIFEST: FeatureManifest = {
  id: 'utm-cleaner',
  title: "UTM Limpiador",
  shortDescription: "UTM Limpiador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/utm-cleaner',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./utm-cleaner.component').then((m) => m.UtmCleanerComponent),
};

export const UTM_CLEANER_FEATURE: FeatureEntry = {
  definition: UTM_CLEANER_DEFINITION,
  manifest: UTM_CLEANER_MANIFEST,
};
