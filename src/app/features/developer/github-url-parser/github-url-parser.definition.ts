import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GITHUB_URL_PARSER_DEFINITION: ToolDefinition = {
  "id": "github-url-parser",
  "name": "GitHub URL Analizador",
  "shortDescription": "GitHub URL Analizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "GitHub URL Analizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "github-url-parser",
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
    "github",
    "url",
    "parser",
    "github url parser",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const GITHUB_URL_PARSER_MANIFEST: FeatureManifest = {
  id: 'github-url-parser',
  title: "GitHub URL Analizador",
  shortDescription: "GitHub URL Analizador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/github-url-parser',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./github-url-parser.component').then((m) => m.GithubUrlParserComponent),
};

export const GITHUB_URL_PARSER_FEATURE: FeatureEntry = {
  definition: GITHUB_URL_PARSER_DEFINITION,
  manifest: GITHUB_URL_PARSER_MANIFEST,
};
