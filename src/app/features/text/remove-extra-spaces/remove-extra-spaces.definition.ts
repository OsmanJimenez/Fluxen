import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_EXTRA_SPACES_DEFINITION: ToolDefinition = {
  "id": "remove-extra-spaces",
  "name": "Eliminar Extra Espacios",
  "shortDescription": "Eliminar Extra Espacios: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Eliminar Extra Espacios: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "remove-extra-spaces",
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
    "remove",
    "extra",
    "spaces",
    "remove extra spaces",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const REMOVE_EXTRA_SPACES_MANIFEST: FeatureManifest = {
  id: 'remove-extra-spaces',
  title: "Eliminar Extra Espacios",
  shortDescription: "Eliminar Extra Espacios: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/remove-extra-spaces',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-extra-spaces.component').then((m) => m.RemoveExtraSpacesComponent),
};

export const REMOVE_EXTRA_SPACES_FEATURE: FeatureEntry = {
  definition: REMOVE_EXTRA_SPACES_DEFINITION,
  manifest: REMOVE_EXTRA_SPACES_MANIFEST,
};
