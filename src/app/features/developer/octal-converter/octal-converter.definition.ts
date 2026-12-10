import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const OCTAL_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "octal-converter",
  "name": "Texto ⇄ Octal",
  "shortDescription": "Texto ⇄ Octal: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Texto ⇄ Octal: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "octal-converter",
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
    "octal",
    "converter",
    "text ⇄ octal",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const OCTAL_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'octal-converter',
  title: "Texto ⇄ Octal",
  shortDescription: "Texto ⇄ Octal: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/octal-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./octal-converter.component').then((m) => m.OctalConverterComponent),
};

export const OCTAL_CONVERTER_FEATURE: FeatureEntry = {
  definition: OCTAL_CONVERTER_DEFINITION,
  manifest: OCTAL_CONVERTER_MANIFEST,
};
