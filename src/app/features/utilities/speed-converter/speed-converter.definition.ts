import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SPEED_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "speed-converter",
  "name": "Velocidad Conversor",
  "shortDescription": "Velocidad Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Velocidad Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "speed-converter",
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
    "speed",
    "converter",
    "speed converter",
    "utilities"
  ]
};

export const SPEED_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'speed-converter',
  title: "Velocidad Conversor",
  shortDescription: "Velocidad Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/speed-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./speed-converter.component').then((m) => m.SpeedConverterComponent),
};

export const SPEED_CONVERTER_FEATURE: FeatureEntry = {
  definition: SPEED_CONVERTER_DEFINITION,
  manifest: SPEED_CONVERTER_MANIFEST,
};
