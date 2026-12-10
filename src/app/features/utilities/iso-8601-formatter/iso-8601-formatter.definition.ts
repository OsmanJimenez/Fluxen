import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ISO_8601_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "iso-8601-formatter",
  "name": "ISO 8601 Formateador",
  "shortDescription": "ISO 8601 Formateador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "ISO 8601 Formateador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "iso-8601-formatter",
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
    "iso",
    "8601",
    "formatter",
    "iso 8601 formatter",
    "utilities"
  ]
};

export const ISO_8601_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'iso-8601-formatter',
  title: "ISO 8601 Formateador",
  shortDescription: "ISO 8601 Formateador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/iso-8601-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./iso-8601-formatter.component').then((m) => m.Iso8601FormatterComponent),
};

export const ISO_8601_FORMATTER_FEATURE: FeatureEntry = {
  definition: ISO_8601_FORMATTER_DEFINITION,
  manifest: ISO_8601_FORMATTER_MANIFEST,
};
