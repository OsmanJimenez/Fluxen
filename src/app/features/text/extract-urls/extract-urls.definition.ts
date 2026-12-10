import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXTRACT_URLS_DEFINITION: ToolDefinition = {
  "id": "extract-urls",
  "name": "Extraer URLs",
  "shortDescription": "Extraer URLs: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Extraer URLs: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "extract-urls",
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
    "extract",
    "urls",
    "extract urls",
    "text"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const EXTRACT_URLS_MANIFEST: FeatureManifest = {
  id: 'extract-urls',
  title: "Extraer URLs",
  shortDescription: "Extraer URLs: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/extract-urls',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./extract-urls.component').then((m) => m.ExtractUrlsComponent),
};

export const EXTRACT_URLS_FEATURE: FeatureEntry = {
  definition: EXTRACT_URLS_DEFINITION,
  manifest: EXTRACT_URLS_MANIFEST,
};
