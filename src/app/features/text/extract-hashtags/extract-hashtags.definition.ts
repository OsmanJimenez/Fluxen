import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXTRACT_HASHTAGS_DEFINITION: ToolDefinition = {
  "id": "extract-hashtags",
  "name": "Extraer Hashtags",
  "shortDescription": "Extraer Hashtags: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Extraer Hashtags: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "extract-hashtags",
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
    "hashtags",
    "extract hashtags",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const EXTRACT_HASHTAGS_MANIFEST: FeatureManifest = {
  id: 'extract-hashtags',
  title: "Extraer Hashtags",
  shortDescription: "Extraer Hashtags: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/extract-hashtags',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./extract-hashtags.component').then((m) => m.ExtractHashtagsComponent),
};

export const EXTRACT_HASHTAGS_FEATURE: FeatureEntry = {
  definition: EXTRACT_HASHTAGS_DEFINITION,
  manifest: EXTRACT_HASHTAGS_MANIFEST,
};
