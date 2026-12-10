import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_TO_JPG_DEFINITION: ToolDefinition = {
  "id": "pdf-to-jpg",
  "name": "PDF a JPG",
  "shortDescription": "Convierte páginas de un PDF a imágenes JPEG con calidad ajustable.",
  "description": "Convierte páginas de un PDF a imágenes JPEG con calidad ajustable.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "jpg"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-to-jpg",
  "operationType": "transform",
  "fidelity": "lossy",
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
      "key": "scale",
      "label": "Resolución / Escala",
      "type": "range",
      "defaultValue": 1.5,
      "min": 0.5,
      "max": 3,
      "step": 0.25,
      "unit": "x"
    },
    {
      "key": "quality",
      "label": "Calidad JPEG",
      "type": "range",
      "defaultValue": 88,
      "min": 15,
      "max": 100,
      "step": 1,
      "unit": "%"
    },
    {
      "key": "backgroundColor",
      "label": "Color de fondo (JPEG sin transparencia)",
      "type": "select",
      "defaultValue": "#ffffff",
      "options": [
        {
          "value": "#ffffff",
          "label": "Blanco (#FFFFFF)"
        },
        {
          "value": "#f8fafc",
          "label": "Gris claro (#F8FAFC)"
        },
        {
          "value": "#000000",
          "label": "Negro (#000000)"
        }
      ]
    }
  ],
  "keywords": [
    "pdf",
    "to",
    "jpg",
    "pdf to jpg",
    "pdf"
  ]
};

export const PDF_TO_JPG_MANIFEST: FeatureManifest = {
  id: 'pdf-to-jpg',
  title: "PDF a JPG",
  shortDescription: "Convierte páginas de un PDF a imágenes JPEG con calidad ajustable.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-to-jpg',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-to-jpg.component').then((m) => m.PdfToJpgComponent),
};

export const PDF_TO_JPG_FEATURE: FeatureEntry = {
  definition: PDF_TO_JPG_DEFINITION,
  manifest: PDF_TO_JPG_MANIFEST,
};
