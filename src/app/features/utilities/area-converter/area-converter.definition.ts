import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AREA_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "area-converter",
  "name": "Área Conversor",
  "shortDescription": "Área Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Área Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "area-converter",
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
    "area",
    "converter",
    "area converter",
    "utilities"
  ]
};

export const AREA_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'area-converter',
  title: "Área Conversor",
  shortDescription: "Área Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/area-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./area-converter.component').then((m) => m.AreaConverterComponent),
};

export const AREA_CONVERTER_FEATURE: FeatureEntry = {
  definition: AREA_CONVERTER_DEFINITION,
  manifest: AREA_CONVERTER_MANIFEST,
};
