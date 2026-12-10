import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FANCY_TO_PLAIN_TEXT_DEFINITION: ToolDefinition = {
  "id": "fancy-to-plain-text",
  "name": "Decorativo Texto a Plano Texto",
  "shortDescription": "Decorativo Texto a Plano Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Decorativo Texto a Plano Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "category": "text",
  "icon": "fx-text",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "fancy-to-plain-text",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "fancy",
    "to",
    "plain",
    "text",
    "fancy text to plain text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const FANCY_TO_PLAIN_TEXT_MANIFEST: FeatureManifest = {
  id: 'fancy-to-plain-text',
  title: "Decorativo Texto a Plano Texto",
  shortDescription: "Decorativo Texto a Plano Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/fancy-to-plain-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./fancy-to-plain-text.component').then((m) => m.FancyToPlainTextComponent),
};

export const FANCY_TO_PLAIN_TEXT_FEATURE: FeatureEntry = {
  definition: FANCY_TO_PLAIN_TEXT_DEFINITION,
  manifest: FANCY_TO_PLAIN_TEXT_MANIFEST,
};
