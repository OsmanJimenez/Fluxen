import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AMOUNT_IN_WORDS_DEFINITION: ToolDefinition = {
  "id": "amount-in-words",
  "name": "Amount in Words (Cheque Writer)",
  "shortDescription": "Amount in Words (Cheque Writer) Money amounts written out for cheques and invoices",
  "description": "Amount in Words (Cheque Writer) Money amounts written out for cheques and invoices",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "amount-in-words",
  "operationType": "calculate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "amount",
    "in",
    "words",
    "amount in words (cheque writer)",
    "utilities"
  ]
};

export const AMOUNT_IN_WORDS_MANIFEST: FeatureManifest = {
  id: 'amount-in-words',
  title: "Amount in Words (Cheque Writer)",
  shortDescription: "Amount in Words (Cheque Writer) Money amounts written out for cheques and invoices",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/amount-in-words',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./amount-in-words.component').then((m) => m.AmountInWordsComponent),
};

export const AMOUNT_IN_WORDS_FEATURE: FeatureEntry = {
  definition: AMOUNT_IN_WORDS_DEFINITION,
  manifest: AMOUNT_IN_WORDS_MANIFEST,
};
