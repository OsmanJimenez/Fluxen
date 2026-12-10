import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_REDACTOR_DEFINITION: ToolDefinition = {
  "id": "text-redactor",
  "name": "Texto Censurador",
  "shortDescription": "Texto Censurador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Texto Censurador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "text-redactor",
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
    "redactor",
    "text redactor",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TEXT_REDACTOR_MANIFEST: FeatureManifest = {
  id: 'text-redactor',
  title: "Texto Censurador",
  shortDescription: "Texto Censurador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/text-redactor',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./text-redactor.component').then((m) => m.TextRedactorComponent),
};

export const TEXT_REDACTOR_FEATURE: FeatureEntry = {
  definition: TEXT_REDACTOR_DEFINITION,
  manifest: TEXT_REDACTOR_MANIFEST,
};
