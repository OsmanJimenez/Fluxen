import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CPC_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "cpc-calculator",
  "name": "CPC Calculadora",
  "shortDescription": "CPC Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "CPC Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "cpc-calculator",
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
    "cpc",
    "calculator",
    "cpc calculator",
    "business"
  ]
};

export const CPC_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'cpc-calculator',
  title: "CPC Calculadora",
  shortDescription: "CPC Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/cpc-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./cpc-calculator.component').then((m) => m.CpcCalculatorComponent),
};

export const CPC_CALCULATOR_FEATURE: FeatureEntry = {
  definition: CPC_CALCULATOR_DEFINITION,
  manifest: CPC_CALCULATOR_MANIFEST,
};
