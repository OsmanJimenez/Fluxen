import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SEMVER_PARSER_DEFINITION: ToolDefinition = {
  "id": "semver-parser",
  "name": "SemVer Analizador",
  "shortDescription": "SemVer Analizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "SemVer Analizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "semver-parser",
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
    "semver",
    "parser",
    "semver parser",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SEMVER_PARSER_MANIFEST: FeatureManifest = {
  id: 'semver-parser',
  title: "SemVer Analizador",
  shortDescription: "SemVer Analizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/semver-parser',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./semver-parser.component').then((m) => m.SemverParserComponent),
};

export const SEMVER_PARSER_FEATURE: FeatureEntry = {
  definition: SEMVER_PARSER_DEFINITION,
  manifest: SEMVER_PARSER_MANIFEST,
};
