import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXTRACT_NUMBERS_DEFINITION: ToolDefinition = {
  "id": "extract-numbers",
  "name": "Extraer Números",
  "shortDescription": "Extraer Números: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Extraer Números: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "extract-numbers",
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
    "numbers",
    "extract numbers",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const EXTRACT_NUMBERS_MANIFEST: FeatureManifest = {
  id: 'extract-numbers',
  title: "Extraer Números",
  shortDescription: "Extraer Números: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/extract-numbers',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./extract-numbers.component').then((m) => m.ExtractNumbersComponent),
};

export const EXTRACT_NUMBERS_FEATURE: FeatureEntry = {
  definition: EXTRACT_NUMBERS_DEFINITION,
  manifest: EXTRACT_NUMBERS_MANIFEST,
};
