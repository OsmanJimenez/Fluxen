import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COMMISSION_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "commission-calculator",
  "name": "Commission Calculadora",
  "shortDescription": "Commission Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Commission Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "commission-calculator",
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
    "commission",
    "calculator",
    "commission calculator",
    "business"
  ]
};

export const COMMISSION_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'commission-calculator',
  title: "Commission Calculadora",
  shortDescription: "Commission Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/commission-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./commission-calculator.component').then((m) => m.CommissionCalculatorComponent),
};

export const COMMISSION_CALCULATOR_FEATURE: FeatureEntry = {
  definition: COMMISSION_CALCULATOR_DEFINITION,
  manifest: COMMISSION_CALCULATOR_MANIFEST,
};
