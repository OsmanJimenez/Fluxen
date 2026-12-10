import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REGEX_MATCH_EXTRACTOR_DEFINITION: ToolDefinition = {
  "id": "regex-match-extractor",
  "name": "Regex Match Extractor",
  "shortDescription": "Regex Match Extractor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Regex Match Extractor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "regex-match-extractor",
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
    "regex",
    "match",
    "extractor",
    "regex match extractor",
    "developer"
  ],
  "sampleInput": "Contacto: hola@fluxen.dev, soporte@ejemplo.com — Tel: +57 300 123 4567"
};

export const REGEX_MATCH_EXTRACTOR_MANIFEST: FeatureManifest = {
  id: 'regex-match-extractor',
  title: "Regex Match Extractor",
  shortDescription: "Regex Match Extractor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/regex-match-extractor',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./regex-match-extractor.component').then((m) => m.RegexMatchExtractorComponent),
};

export const REGEX_MATCH_EXTRACTOR_FEATURE: FeatureEntry = {
  definition: REGEX_MATCH_EXTRACTOR_DEFINITION,
  manifest: REGEX_MATCH_EXTRACTOR_MANIFEST,
};
