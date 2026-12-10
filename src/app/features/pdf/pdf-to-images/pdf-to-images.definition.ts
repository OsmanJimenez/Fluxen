import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_TO_IMAGES_DEFINITION: ToolDefinition = {
  "id": "pdf-to-images",
  "name": "PDF a imágenes",
  "shortDescription": "Selecciona páginas de un PDF y renderízalas a PNG, JPG o WebP.",
  "description": "Previsualiza tu documento, elige qué páginas exportar y ajusta escala y calidad con PDF.js local.",
  "category": "pdf",
  "icon": "fx-pdf",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-to-images",
  "operationType": "convert",
  "fidelity": "lossy",
  "limitations": [
    "Documentos extensos a escala 3x consumen más memoria RAM en el dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "format",
      "label": "Formato de imagen",
      "type": "select",
      "defaultValue": "png",
      "options": [
        {
          "value": "png",
          "label": "PNG (sin pérdida adicional)"
        },
        {
          "value": "jpg",
          "label": "JPG (más ligero)"
        },
        {
          "value": "webp",
          "label": "WebP (moderno)"
        }
      ]
    },
    {
      "key": "scale",
      "label": "Escala de renderizado",
      "type": "range",
      "defaultValue": 1.5,
      "min": 0.75,
      "max": 3,
      "step": 0.25,
      "unit": "x"
    },
    {
      "key": "quality",
      "label": "Calidad (JPG / WebP)",
      "type": "range",
      "defaultValue": 90,
      "min": 30,
      "max": 100,
      "step": 5,
      "unit": "%"
    }
  ],
  "keywords": [
    "pdf",
    "imagenes",
    "png",
    "jpg",
    "webp",
    "paginas",
    "renderizar"
  ]
};

export const PDF_TO_IMAGES_MANIFEST: FeatureManifest = {
  id: 'pdf-to-images',
  title: "PDF a imágenes",
  shortDescription: "Selecciona páginas de un PDF y renderízalas a PNG, JPG o WebP.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-to-images',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-to-images.component').then((m) => m.PdfToImagesComponent),
};

export const PDF_TO_IMAGES_FEATURE: FeatureEntry = {
  definition: PDF_TO_IMAGES_DEFINITION,
  manifest: PDF_TO_IMAGES_MANIFEST,
};
