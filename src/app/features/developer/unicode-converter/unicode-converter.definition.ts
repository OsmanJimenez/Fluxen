import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UNICODE_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "unicode-converter",
  "name": "Unicode Escape Conversor",
  "shortDescription": "Unicode Escape Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Unicode Escape Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "unicode-converter",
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
    "converter",
    "unicode escape converter",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const UNICODE_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'unicode-converter',
  title: "Unicode Escape Conversor",
  shortDescription: "Unicode Escape Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/unicode-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./unicode-converter.component').then((m) => m.UnicodeConverterComponent),
};

export const UNICODE_CONVERTER_FEATURE: FeatureEntry = {
  definition: UNICODE_CONVERTER_DEFINITION,
  manifest: UNICODE_CONVERTER_MANIFEST,
};
