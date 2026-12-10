import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REVERSE_LINES_DEFINITION: ToolDefinition = {
  "id": "reverse-lines",
  "name": "Invertir Líneas",
  "shortDescription": "Invertir Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Invertir Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "reverse-lines",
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
    "reverse",
    "lines",
    "reverse lines",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const REVERSE_LINES_MANIFEST: FeatureManifest = {
  id: 'reverse-lines',
  title: "Invertir Líneas",
  shortDescription: "Invertir Líneas: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/reverse-lines',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./reverse-lines.component').then((m) => m.ReverseLinesComponent),
};

export const REVERSE_LINES_FEATURE: FeatureEntry = {
  definition: REVERSE_LINES_DEFINITION,
  manifest: REVERSE_LINES_MANIFEST,
};
