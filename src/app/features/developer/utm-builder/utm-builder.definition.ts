import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UTM_BUILDER_DEFINITION: ToolDefinition = {
  "id": "utm-builder",
  "name": "UTM Enlaces Constructor",
  "shortDescription": "UTM Enlaces Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "UTM Enlaces Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "utm-builder",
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
    "utm",
    "builder",
    "utm link builder",
    "developer"
  ],
  "sampleInput": "https://osmanjimenez.github.io/Fluxen/?utm_source=demo&utm_medium=social&ref=123&tool=json"
};

export const UTM_BUILDER_MANIFEST: FeatureManifest = {
  id: 'utm-builder',
  title: "UTM Enlaces Constructor",
  shortDescription: "UTM Enlaces Constructor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/utm-builder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./utm-builder.component').then((m) => m.UtmBuilderComponent),
};

export const UTM_BUILDER_FEATURE: FeatureEntry = {
  definition: UTM_BUILDER_DEFINITION,
  manifest: UTM_BUILDER_MANIFEST,
};
