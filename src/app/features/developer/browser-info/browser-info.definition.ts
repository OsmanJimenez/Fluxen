import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BROWSER_INFO_DEFINITION: ToolDefinition = {
  "id": "browser-info",
  "name": "Info del navegador",
  "shortDescription": "Info del navegador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Info del navegador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "browser-info",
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
    "browser",
    "info",
    "browser info",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const BROWSER_INFO_MANIFEST: FeatureManifest = {
  id: 'browser-info',
  title: "Info del navegador",
  shortDescription: "Info del navegador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/browser-info',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./browser-info.component').then((m) => m.BrowserInfoComponent),
};

export const BROWSER_INFO_FEATURE: FeatureEntry = {
  definition: BROWSER_INFO_DEFINITION,
  manifest: BROWSER_INFO_MANIFEST,
};
