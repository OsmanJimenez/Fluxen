import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CPM_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "cpm-calculator",
  "name": "CPM Calculadora",
  "shortDescription": "CPM Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "CPM Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "cpm-calculator",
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
    "cpm",
    "calculator",
    "cpm calculator",
    "business"
  ]
};

export const CPM_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'cpm-calculator',
  title: "CPM Calculadora",
  shortDescription: "CPM Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/cpm-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./cpm-calculator.component').then((m) => m.CpmCalculatorComponent),
};

export const CPM_CALCULATOR_FEATURE: FeatureEntry = {
  definition: CPM_CALCULATOR_DEFINITION,
  manifest: CPM_CALCULATOR_MANIFEST,
};
