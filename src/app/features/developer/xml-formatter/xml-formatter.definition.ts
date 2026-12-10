import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const XML_FORMATTER_DEFINITION: ToolDefinition = {
  "id": "xml-formatter",
  "name": "XML Formateador",
  "shortDescription": "XML Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "XML Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "xml-formatter",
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
    "xml",
    "formatter",
    "xml formatter",
    "developer"
  ],
  "sampleInput": "<fluxen><suite version=\"1.0\"><local>true</local></suite></fluxen>"
};

export const XML_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'xml-formatter',
  title: "XML Formateador",
  shortDescription: "XML Formateador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/xml-formatter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./xml-formatter.component').then((m) => m.XmlFormatterComponent),
};

export const XML_FORMATTER_FEATURE: FeatureEntry = {
  definition: XML_FORMATTER_DEFINITION,
  manifest: XML_FORMATTER_MANIFEST,
};
