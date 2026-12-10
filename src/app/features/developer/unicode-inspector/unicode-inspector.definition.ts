import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UNICODE_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "unicode-inspector",
  "name": "Unicode Caracteres Inspector",
  "shortDescription": "Unicode Caracteres Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Unicode Caracteres Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "unicode-inspector",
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
    "unicode",
    "inspector",
    "unicode character inspector",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const UNICODE_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'unicode-inspector',
  title: "Unicode Caracteres Inspector",
  shortDescription: "Unicode Caracteres Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/unicode-inspector',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./unicode-inspector.component').then((m) => m.UnicodeInspectorComponent),
};

export const UNICODE_INSPECTOR_FEATURE: FeatureEntry = {
  definition: UNICODE_INSPECTOR_DEFINITION,
  manifest: UNICODE_INSPECTOR_MANIFEST,
};
