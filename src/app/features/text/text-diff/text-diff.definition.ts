import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_DIFF_DEFINITION: ToolDefinition = {
  "id": "text-diff",
  "name": "Texto Diff",
  "shortDescription": "Texto Diff: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Texto Diff: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "text-diff",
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
    "text",
    "diff",
    "text diff",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TEXT_DIFF_MANIFEST: FeatureManifest = {
  id: 'text-diff',
  title: "Texto Diff",
  shortDescription: "Texto Diff: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/text-diff',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./text-diff.component').then((m) => m.TextDiffComponent),
};

export const TEXT_DIFF_FEATURE: FeatureEntry = {
  definition: TEXT_DIFF_DEFINITION,
  manifest: TEXT_DIFF_MANIFEST,
};
