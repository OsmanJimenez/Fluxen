import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VOLUME_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "volume-converter",
  "name": "Volumen Conversor",
  "shortDescription": "Volumen Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Volumen Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "volume-converter",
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
    "volume",
    "converter",
    "volume converter",
    "utilities"
  ]
};

export const VOLUME_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'volume-converter',
  title: "Volumen Conversor",
  shortDescription: "Volumen Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/volume-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./volume-converter.component').then((m) => m.VolumeConverterComponent),
};

export const VOLUME_CONVERTER_FEATURE: FeatureEntry = {
  definition: VOLUME_CONVERTER_DEFINITION,
  manifest: VOLUME_CONVERTER_MANIFEST,
};
