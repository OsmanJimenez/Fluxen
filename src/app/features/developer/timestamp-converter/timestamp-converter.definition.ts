import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TIMESTAMP_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "timestamp-converter",
  "name": "Timestamp Conversor",
  "shortDescription": "Timestamp Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Timestamp Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "timestamp-converter",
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
    "timestamp",
    "converter",
    "timestamp converter",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TIMESTAMP_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'timestamp-converter',
  title: "Timestamp Conversor",
  shortDescription: "Timestamp Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/timestamp-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./timestamp-converter.component').then((m) => m.TimestampConverterComponent),
};

export const TIMESTAMP_CONVERTER_FEATURE: FeatureEntry = {
  definition: TIMESTAMP_CONVERTER_DEFINITION,
  manifest: TIMESTAMP_CONVERTER_MANIFEST,
};
