import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ASCII_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "ascii-converter",
  "name": "Texto ⇄ ASCII Codes",
  "shortDescription": "Texto ⇄ ASCII Codes: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Texto ⇄ ASCII Codes: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "ascii-converter",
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
    "ascii",
    "converter",
    "text ⇄ ascii codes",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const ASCII_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'ascii-converter',
  title: "Texto ⇄ ASCII Codes",
  shortDescription: "Texto ⇄ ASCII Codes: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/ascii-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./ascii-converter.component').then((m) => m.AsciiConverterComponent),
};

export const ASCII_CONVERTER_FEATURE: FeatureEntry = {
  definition: ASCII_CONVERTER_DEFINITION,
  manifest: ASCII_CONVERTER_MANIFEST,
};
