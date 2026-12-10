import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ASCII_TABLE_DEFINITION: ToolDefinition = {
  "id": "ascii-table",
  "name": "ASCII Table",
  "shortDescription": "ASCII Table: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "ASCII Table: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "ascii-table",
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
    "ascii",
    "table",
    "ascii table",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const ASCII_TABLE_MANIFEST: FeatureManifest = {
  id: 'ascii-table',
  title: "ASCII Table",
  shortDescription: "ASCII Table: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/ascii-table',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./ascii-table.component').then((m) => m.AsciiTableComponent),
};

export const ASCII_TABLE_FEATURE: FeatureEntry = {
  definition: ASCII_TABLE_DEFINITION,
  manifest: ASCII_TABLE_MANIFEST,
};
