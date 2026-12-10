import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SMART_QUOTES_DEFINITION: ToolDefinition = {
  "id": "smart-quotes",
  "name": "Comillas tipográficas a Straight",
  "shortDescription": "Comillas tipográficas a Straight: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Comillas tipográficas a Straight: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "smart-quotes",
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
    "smart",
    "quotes",
    "smart quotes to straight",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SMART_QUOTES_MANIFEST: FeatureManifest = {
  id: 'smart-quotes',
  title: "Comillas tipográficas a Straight",
  shortDescription: "Comillas tipográficas a Straight: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/smart-quotes',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./smart-quotes.component').then((m) => m.SmartQuotesComponent),
};

export const SMART_QUOTES_FEATURE: FeatureEntry = {
  definition: SMART_QUOTES_DEFINITION,
  manifest: SMART_QUOTES_MANIFEST,
};
