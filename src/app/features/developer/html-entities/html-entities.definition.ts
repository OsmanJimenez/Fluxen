import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTML_ENTITIES_DEFINITION: ToolDefinition = {
  "id": "html-entities",
  "name": "HTML Codificador",
  "shortDescription": "HTML Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTML Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "html-entities",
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
    "html",
    "entities",
    "html encoder",
    "developer"
  ],
  "sampleInput": "<h1>Fluxen</h1><p>Suite <strong>local</strong> de herramientas.</p>"
};

export const HTML_ENTITIES_MANIFEST: FeatureManifest = {
  id: 'html-entities',
  title: "HTML Codificador",
  shortDescription: "HTML Codificador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/html-entities',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./html-entities.component').then((m) => m.HtmlEntitiesComponent),
};

export const HTML_ENTITIES_FEATURE: FeatureEntry = {
  definition: HTML_ENTITIES_DEFINITION,
  manifest: HTML_ENTITIES_MANIFEST,
};
