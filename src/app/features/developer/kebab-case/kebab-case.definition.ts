import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const KEBAB_CASE_DEFINITION: ToolDefinition = {
  "id": "kebab-case",
  "name": "kebab-case",
  "shortDescription": "Text kebab-case Convert text to kebab-case",
  "description": "Text kebab-case Convert text to kebab-case",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "kebab-case",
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
    "kebab",
    "case",
    "kebab-case",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const KEBAB_CASE_MANIFEST: FeatureManifest = {
  id: 'kebab-case',
  title: "kebab-case",
  shortDescription: "Text kebab-case Convert text to kebab-case",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/kebab-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./kebab-case.component').then((m) => m.KebabCaseComponent),
};

export const KEBAB_CASE_FEATURE: FeatureEntry = {
  definition: KEBAB_CASE_DEFINITION,
  manifest: KEBAB_CASE_MANIFEST,
};
