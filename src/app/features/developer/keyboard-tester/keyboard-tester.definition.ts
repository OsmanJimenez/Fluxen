import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const KEYBOARD_TESTER_DEFINITION: ToolDefinition = {
  "id": "keyboard-tester",
  "name": "Teclado Inspector",
  "shortDescription": "Teclado Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Teclado Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "keyboard-tester",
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
    "keyboard",
    "tester",
    "keyboard inspector",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const KEYBOARD_TESTER_MANIFEST: FeatureManifest = {
  id: 'keyboard-tester',
  title: "Teclado Inspector",
  shortDescription: "Teclado Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/keyboard-tester',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./keyboard-tester.component').then((m) => m.KeyboardTesterComponent),
};

export const KEYBOARD_TESTER_FEATURE: FeatureEntry = {
  definition: KEYBOARD_TESTER_DEFINITION,
  manifest: KEYBOARD_TESTER_MANIFEST,
};
