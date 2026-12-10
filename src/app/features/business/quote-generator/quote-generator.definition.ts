import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const QUOTE_GENERATOR_DEFINITION: ToolDefinition = {
  "id": "quote-generator",
  "name": "Cotización / Presupuesto Generador",
  "shortDescription": "Cotización / Presupuesto Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Cotización / Presupuesto Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "category": "business",
  "icon": "fx-business",
  "archetype": "business-doc",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "business-doc",
  "operationId": "quote-generator",
  "operationType": "generate",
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
    "quote",
    "generator",
    "quote / estimate generator",
    "business"
  ]
};

export const QUOTE_GENERATOR_MANIFEST: FeatureManifest = {
  id: 'quote-generator',
  title: "Cotización / Presupuesto Generador",
  shortDescription: "Cotización / Presupuesto Generador: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/quote-generator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./quote-generator.component').then((m) => m.QuoteGeneratorComponent),
};

export const QUOTE_GENERATOR_FEATURE: FeatureEntry = {
  definition: QUOTE_GENERATOR_DEFINITION,
  manifest: QUOTE_GENERATOR_MANIFEST,
};
