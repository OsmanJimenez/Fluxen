import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REVENUE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "revenue-calculator",
  "name": "Revenue Calculadora",
  "shortDescription": "Revenue Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Revenue Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "revenue-calculator",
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
    "revenue",
    "calculator",
    "revenue calculator",
    "business"
  ]
};

export const REVENUE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'revenue-calculator',
  title: "Revenue Calculadora",
  shortDescription: "Revenue Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/revenue-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./revenue-calculator.component').then((m) => m.RevenueCalculatorComponent),
};

export const REVENUE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: REVENUE_CALCULATOR_DEFINITION,
  manifest: REVENUE_CALCULATOR_MANIFEST,
};
