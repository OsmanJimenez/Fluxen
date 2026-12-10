import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_WATERMARK_DEFINITION: ToolDefinition = {
  "id": "pdf-watermark",
  "name": "Marca de agua en PDF",
  "shortDescription": "Superpone texto semitransparente con ángulo y opacidad configurables.",
  "description": "Superpone texto semitransparente con ángulo y opacidad configurables.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdf-lib",
  "operationId": "pdf-watermark",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [
    {
      "key": "text",
      "label": "Texto de marca de agua",
      "type": "text",
      "defaultValue": "CONFIDENCIAL"
    }
  ],
  "keywords": [
    "pdf",
    "watermark",
    "add watermark",
    "pdf"
  ]
};

export const PDF_WATERMARK_MANIFEST: FeatureManifest = {
  id: 'pdf-watermark',
  title: "Marca de agua en PDF",
  shortDescription: "Superpone texto semitransparente con ángulo y opacidad configurables.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-watermark',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-watermark.component').then((m) => m.PdfWatermarkComponent),
};

export const PDF_WATERMARK_FEATURE: FeatureEntry = {
  definition: PDF_WATERMARK_DEFINITION,
  manifest: PDF_WATERMARK_MANIFEST,
};
