import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CONVERSION_RATE_DEFINITION: ToolDefinition = {
  "id": "conversion-rate",
  "name": "Conversion Rate Calculadora",
  "shortDescription": "Conversion Rate Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Conversion Rate Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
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
  "operationId": "conversion-rate",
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
    "conversion",
    "rate",
    "conversion rate calculator",
    "business"
  ]
};

export const CONVERSION_RATE_MANIFEST: FeatureManifest = {
  id: 'conversion-rate',
  title: "Conversion Rate Calculadora",
  shortDescription: "Conversion Rate Calculadora: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/conversion-rate',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./conversion-rate.component').then((m) => m.ConversionRateComponent),
};

export const CONVERSION_RATE_FEATURE: FeatureEntry = {
  definition: CONVERSION_RATE_DEFINITION,
  manifest: CONVERSION_RATE_MANIFEST,
};
