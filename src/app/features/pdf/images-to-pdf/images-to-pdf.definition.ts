import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGES_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "images-to-pdf",
  "name": "Imágenes a PDF",
  "shortDescription": "Reordena imágenes y conviértelas en un PDF con tamaño, orientación y márgenes configurables.",
  "description": "Agrupa imágenes PNG, JPG o WebP en un documento PDF multipágina con vista previa del resultado.",
  "category": "pdf",
  "icon": "fx-pdf",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 50,
  "engineId": "pdf-lib",
  "operationId": "images-to-pdf",
  "operationType": "convert",
  "fidelity": "lossless",
  "limitations": [
    "Las imágenes WebP se convierten a PNG antes de incrustarse en el PDF."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "pageSize",
      "label": "Tamaño de página",
      "type": "select",
      "defaultValue": "fit",
      "options": [
        {
          "value": "fit",
          "label": "Ajustar al tamaño de cada imagen"
        },
        {
          "value": "a4",
          "label": "A4 estándar"
        }
      ]
    },
    {
      "key": "orientation",
      "label": "Orientación (solo A4)",
      "type": "select",
      "defaultValue": "portrait",
      "options": [
        {
          "value": "portrait",
          "label": "Vertical"
        },
        {
          "value": "landscape",
          "label": "Horizontal"
        }
      ]
    },
    {
      "key": "margin",
      "label": "Margen (pt)",
      "type": "range",
      "defaultValue": 24,
      "min": 0,
      "max": 72,
      "step": 4,
      "unit": "pt"
    },
    {
      "key": "outputName",
      "label": "Nombre del PDF",
      "type": "text",
      "defaultValue": "imagenes.pdf",
      "placeholder": "imagenes.pdf"
    }
  ],
  "keywords": [
    "imagenes",
    "fotos",
    "jpg",
    "png",
    "pdf",
    "crear pdf"
  ]
};

export const IMAGES_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'images-to-pdf',
  title: "Imágenes a PDF",
  shortDescription: "Reordena imágenes y conviértelas en un PDF con tamaño, orientación y márgenes configurables.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/images-to-pdf',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./images-to-pdf.component').then((m) => m.ImagesToPdfComponent),
};

export const IMAGES_TO_PDF_FEATURE: FeatureEntry = {
  definition: IMAGES_TO_PDF_DEFINITION,
  manifest: IMAGES_TO_PDF_MANIFEST,
};
