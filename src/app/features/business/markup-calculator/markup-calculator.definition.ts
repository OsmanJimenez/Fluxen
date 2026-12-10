import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MARKUP_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "markup-calculator",
  "name": "Markup Calculadora",
  "shortDescription": "Markup Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Markup Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "markup-calculator",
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
    "markup",
    "calculator",
    "markup calculator",
    "business"
  ]
};

export const MARKUP_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'markup-calculator',
  title: "Markup Calculadora",
  shortDescription: "Markup Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/markup-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./markup-calculator.component').then((m) => m.MarkupCalculatorComponent),
};

export const MARKUP_CALCULATOR_FEATURE: FeatureEntry = {
  definition: MARKUP_CALCULATOR_DEFINITION,
  manifest: MARKUP_CALCULATOR_MANIFEST,
};
