import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CASE_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "case-converter",
  "name": "Conversor de mayúsculas",
  "shortDescription": "Transforma texto entre mayúsculas, minúsculas, título y formatos de código.",
  "description": "Transforma texto entre mayúsculas, minúsculas, título y formatos de código.",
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
  "operationId": "case-converter",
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
    "case",
    "converter",
    "case converter",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CASE_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'case-converter',
  title: "Conversor de mayúsculas",
  shortDescription: "Transforma texto entre mayúsculas, minúsculas, título y formatos de código.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/case-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./case-converter.component').then((m) => m.CaseConverterComponent),
};

export const CASE_CONVERTER_FEATURE: FeatureEntry = {
  definition: CASE_CONVERTER_DEFINITION,
  manifest: CASE_CONVERTER_MANIFEST,
};
