import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UNIT_PRICE_DEFINITION: ToolDefinition = {
  "id": "unit-price",
  "name": "Precio unitario Comparación",
  "shortDescription": "Precio unitario Comparación: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Precio unitario Comparación: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "unit-price",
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
    "unit",
    "price",
    "unit price comparison",
    "utilities"
  ]
};

export const UNIT_PRICE_MANIFEST: FeatureManifest = {
  id: 'unit-price',
  title: "Precio unitario Comparación",
  shortDescription: "Precio unitario Comparación: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/unit-price',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./unit-price.component').then((m) => m.UnitPriceComponent),
};

export const UNIT_PRICE_FEATURE: FeatureEntry = {
  definition: UNIT_PRICE_DEFINITION,
  manifest: UNIT_PRICE_MANIFEST,
};
