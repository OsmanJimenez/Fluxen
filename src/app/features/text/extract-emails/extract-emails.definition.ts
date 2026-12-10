import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXTRACT_EMAILS_DEFINITION: ToolDefinition = {
  "id": "extract-emails",
  "name": "Extraer Emails",
  "shortDescription": "Extraer Emails: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Extraer Emails: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "extract-emails",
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
    "extract",
    "emails",
    "extract emails",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const EXTRACT_EMAILS_MANIFEST: FeatureManifest = {
  id: 'extract-emails',
  title: "Extraer Emails",
  shortDescription: "Extraer Emails: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/extract-emails',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./extract-emails.component').then((m) => m.ExtractEmailsComponent),
};

export const EXTRACT_EMAILS_FEATURE: FeatureEntry = {
  definition: EXTRACT_EMAILS_DEFINITION,
  manifest: EXTRACT_EMAILS_MANIFEST,
};
