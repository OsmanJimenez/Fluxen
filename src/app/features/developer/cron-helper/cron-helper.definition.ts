import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CRON_HELPER_DEFINITION: ToolDefinition = {
  "id": "cron-helper",
  "name": "Asistente de expresiones Cron",
  "shortDescription": "Interpreta expresiones Cron de 5 campos y calcula próximas ejecuciones.",
  "description": "Interpreta expresiones Cron de 5 campos y calcula próximas ejecuciones.",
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
  "operationId": "cron-helper",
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
    "cron",
    "helper",
    "cron expression helper",
    "developer"
  ],
  "sampleInput": "0 9 * * 1-5"
};

export const CRON_HELPER_MANIFEST: FeatureManifest = {
  id: 'cron-helper',
  title: "Asistente de expresiones Cron",
  shortDescription: "Interpreta expresiones Cron de 5 campos y calcula próximas ejecuciones.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/cron-helper',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./cron-helper.component').then((m) => m.CronHelperComponent),
};

export const CRON_HELPER_FEATURE: FeatureEntry = {
  definition: CRON_HELPER_DEFINITION,
  manifest: CRON_HELPER_MANIFEST,
};
