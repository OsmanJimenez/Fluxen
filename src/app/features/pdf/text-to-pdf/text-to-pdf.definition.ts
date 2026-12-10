import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEXT_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "text-to-pdf",
  "name": "Text to PDF",
  "shortDescription": "Text Text to PDF Turn plain text into a clean, paginated PDF",
  "description": "Text Text to PDF Turn plain text into a clean, paginated PDF",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "pdf-lib",
  "operationId": "text-to-pdf",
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
    "text",
    "to",
    "pdf",
    "text to pdf",
    "pdf"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TEXT_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'text-to-pdf',
  title: "Text to PDF",
  shortDescription: "Text Text to PDF Turn plain text into a clean, paginated PDF",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/text-to-pdf',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./text-to-pdf.component').then((m) => m.TextToPdfComponent),
};

export const TEXT_TO_PDF_FEATURE: FeatureEntry = {
  definition: TEXT_TO_PDF_DEFINITION,
  manifest: TEXT_TO_PDF_MANIFEST,
};
