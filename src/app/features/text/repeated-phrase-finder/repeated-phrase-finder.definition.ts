import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REPEATED_PHRASE_FINDER_DEFINITION: ToolDefinition = {
  "id": "repeated-phrase-finder",
  "name": "Frases repetidas Buscador",
  "shortDescription": "Frases repetidas Buscador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Frases repetidas Buscador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "repeated-phrase-finder",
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
    "repeated",
    "phrase",
    "finder",
    "repeated phrase finder",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const REPEATED_PHRASE_FINDER_MANIFEST: FeatureManifest = {
  id: 'repeated-phrase-finder',
  title: "Frases repetidas Buscador",
  shortDescription: "Frases repetidas Buscador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/repeated-phrase-finder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./repeated-phrase-finder.component').then((m) => m.RepeatedPhraseFinderComponent),
};

export const REPEATED_PHRASE_FINDER_FEATURE: FeatureEntry = {
  definition: REPEATED_PHRASE_FINDER_DEFINITION,
  manifest: REPEATED_PHRASE_FINDER_MANIFEST,
};
