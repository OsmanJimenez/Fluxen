import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const READING_TIME_DEFINITION: ToolDefinition = {
  "id": "reading-time",
  "name": "Lectura Tiempo",
  "shortDescription": "Lectura Tiempo: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Lectura Tiempo: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "reading-time",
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
    "reading",
    "time",
    "reading time",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const READING_TIME_MANIFEST: FeatureManifest = {
  id: 'reading-time',
  title: "Lectura Tiempo",
  shortDescription: "Lectura Tiempo: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/reading-time',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./reading-time.component').then((m) => m.ReadingTimeComponent),
};

export const READING_TIME_FEATURE: FeatureEntry = {
  definition: READING_TIME_DEFINITION,
  manifest: READING_TIME_MANIFEST,
};
