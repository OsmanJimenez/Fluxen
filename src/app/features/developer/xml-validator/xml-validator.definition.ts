import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const XML_VALIDATOR_DEFINITION: ToolDefinition = {
  "id": "xml-validator",
  "name": "XML Validador",
  "shortDescription": "XML Validador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "XML Validador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "xml-validator",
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
    "validator",
    "xml validator",
    "developer"
  ],
  "sampleInput": "<fluxen><suite version=\"1.0\"><local>true</local></suite></fluxen>"
};

export const XML_VALIDATOR_MANIFEST: FeatureManifest = {
  id: 'xml-validator',
  title: "XML Validador",
  shortDescription: "XML Validador: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/xml-validator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./xml-validator.component').then((m) => m.XmlValidatorComponent),
};

export const XML_VALIDATOR_FEATURE: FeatureEntry = {
  definition: XML_VALIDATOR_DEFINITION,
  manifest: XML_VALIDATOR_MANIFEST,
};
