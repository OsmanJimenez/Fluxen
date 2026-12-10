import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_EXTRACT_ODD_EVEN_DEFINITION: ToolDefinition = {
  "id": "pdf-extract-odd-even",
  "name": "Extract Odd or Even Pages",
  "shortDescription": "PDF Extract Odd or Even Pages Split out odd or even pages (e.g. for duplex scans)",
  "description": "PDF Extract Odd or Even Pages Split out odd or even pages (e.g. for duplex scans)",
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
  "operationId": "pdf-extract-odd-even",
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
      "key": "parity",
      "label": "Páginas a conservar",
      "type": "select",
      "defaultValue": "odd",
      "options": [
        {
          "value": "odd",
          "label": "Impares (1, 3, 5...)"
        },
        {
          "value": "even",
          "label": "Pares (2, 4, 6...)"
        }
      ]
    }
  ],
  "keywords": [
    "pdf",
    "extract",
    "odd",
    "even",
    "extract odd or even pages",
    "pdf"
  ]
};

export const PDF_EXTRACT_ODD_EVEN_MANIFEST: FeatureManifest = {
  id: 'pdf-extract-odd-even',
  title: "Extract Odd or Even Pages",
  shortDescription: "PDF Extract Odd or Even Pages Split out odd or even pages (e.g. for duplex scans)",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-extract-odd-even',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-extract-odd-even.component').then((m) => m.PdfExtractOddEvenComponent),
};

export const PDF_EXTRACT_ODD_EVEN_FEATURE: FeatureEntry = {
  definition: PDF_EXTRACT_ODD_EVEN_DEFINITION,
  manifest: PDF_EXTRACT_ODD_EVEN_MANIFEST,
};
