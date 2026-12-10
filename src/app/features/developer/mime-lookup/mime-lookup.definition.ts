import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MIME_LOOKUP_DEFINITION: ToolDefinition = {
  "id": "mime-lookup",
  "name": "MIME Type Consulta",
  "shortDescription": "MIME Type Consulta: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "MIME Type Consulta: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "mime-lookup",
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
    "mime",
    "lookup",
    "mime type lookup",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const MIME_LOOKUP_MANIFEST: FeatureManifest = {
  id: 'mime-lookup',
  title: "MIME Type Consulta",
  shortDescription: "MIME Type Consulta: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/mime-lookup',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./mime-lookup.component').then((m) => m.MimeLookupComponent),
};

export const MIME_LOOKUP_FEATURE: FeatureEntry = {
  definition: MIME_LOOKUP_DEFINITION,
  manifest: MIME_LOOKUP_MANIFEST,
};
