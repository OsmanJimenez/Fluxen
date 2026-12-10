import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTTP_STATUS_DEFINITION: ToolDefinition = {
  "id": "http-status",
  "name": "HTTP Códigos de estado",
  "shortDescription": "HTTP Códigos de estado: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTTP Códigos de estado: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "http-status",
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
    "http",
    "status",
    "http status codes",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const HTTP_STATUS_MANIFEST: FeatureManifest = {
  id: 'http-status',
  title: "HTTP Códigos de estado",
  shortDescription: "HTTP Códigos de estado: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/http-status',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./http-status.component').then((m) => m.HttpStatusComponent),
};

export const HTTP_STATUS_FEATURE: FeatureEntry = {
  definition: HTTP_STATUS_DEFINITION,
  manifest: HTTP_STATUS_MANIFEST,
};
