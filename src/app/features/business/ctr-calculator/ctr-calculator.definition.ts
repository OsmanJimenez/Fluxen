import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CTR_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "ctr-calculator",
  "name": "CTR Calculadora",
  "shortDescription": "CTR Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "CTR Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "ctr-calculator",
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
    "ctr",
    "calculator",
    "ctr calculator",
    "business"
  ]
};

export const CTR_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'ctr-calculator',
  title: "CTR Calculadora",
  shortDescription: "CTR Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/ctr-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ctr-calculator.component').then((m) => m.CtrCalculatorComponent),
};

export const CTR_CALCULATOR_FEATURE: FeatureEntry = {
  definition: CTR_CALCULATOR_DEFINITION,
  manifest: CTR_CALCULATOR_MANIFEST,
};
