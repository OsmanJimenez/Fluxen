import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PROFIT_MARGIN_DEFINITION: ToolDefinition = {
  "id": "profit-margin",
  "name": "Margen de ganancia Calculadora",
  "shortDescription": "Margen de ganancia Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Margen de ganancia Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "category": "business",
  "icon": "fx-business",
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
  "operationId": "profit-margin",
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
    "profit",
    "margin",
    "profit margin calculator",
    "business"
  ]
};

export const PROFIT_MARGIN_MANIFEST: FeatureManifest = {
  id: 'profit-margin',
  title: "Margen de ganancia Calculadora",
  shortDescription: "Margen de ganancia Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/profit-margin',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./profit-margin.component').then((m) => m.ProfitMarginComponent),
};

export const PROFIT_MARGIN_FEATURE: FeatureEntry = {
  definition: PROFIT_MARGIN_DEFINITION,
  manifest: PROFIT_MARGIN_MANIFEST,
};
