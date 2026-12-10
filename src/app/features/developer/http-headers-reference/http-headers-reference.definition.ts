import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HTTP_HEADERS_REFERENCE_DEFINITION: ToolDefinition = {
  "id": "http-headers-reference",
  "name": "HTTP Cabeceras Referencia",
  "shortDescription": "HTTP Cabeceras Referencia: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "HTTP Cabeceras Referencia: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "http-headers-reference",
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
    "http",
    "headers",
    "reference",
    "http headers reference",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const HTTP_HEADERS_REFERENCE_MANIFEST: FeatureManifest = {
  id: 'http-headers-reference',
  title: "HTTP Cabeceras Referencia",
  shortDescription: "HTTP Cabeceras Referencia: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/http-headers-reference',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./http-headers-reference.component').then((m) => m.HttpHeadersReferenceComponent),
};

export const HTTP_HEADERS_REFERENCE_FEATURE: FeatureEntry = {
  definition: HTTP_HEADERS_REFERENCE_DEFINITION,
  manifest: HTTP_HEADERS_REFERENCE_MANIFEST,
};
