import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXTRACT_PHONE_NUMBERS_DEFINITION: ToolDefinition = {
  "id": "extract-phone-numbers",
  "name": "Extract Phone Numbers",
  "shortDescription": "Text Extract Phone Numbers Find phone numbers in text",
  "description": "Text Extract Phone Numbers Find phone numbers in text",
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
  "operationId": "extract-phone-numbers",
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
    "phone",
    "numbers",
    "extract phone numbers",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const EXTRACT_PHONE_NUMBERS_MANIFEST: FeatureManifest = {
  id: 'extract-phone-numbers',
  title: "Extract Phone Numbers",
  shortDescription: "Text Extract Phone Numbers Find phone numbers in text",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/extract-phone-numbers',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./extract-phone-numbers.component').then((m) => m.ExtractPhoneNumbersComponent),
};

export const EXTRACT_PHONE_NUMBERS_FEATURE: FeatureEntry = {
  definition: EXTRACT_PHONE_NUMBERS_DEFINITION,
  manifest: EXTRACT_PHONE_NUMBERS_MANIFEST,
};
