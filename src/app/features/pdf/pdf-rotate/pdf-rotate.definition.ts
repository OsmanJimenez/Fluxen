import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_ROTATE_DEFINITION: ToolDefinition = {
  "id": "pdf-rotate",
  "name": "Rotar PDF",
  "shortDescription": "Gira páginas seleccionadas 90°, 180° o 270° de forma permanente.",
  "description": "Gira páginas seleccionadas 90°, 180° o 270° de forma permanente.",
  "category": "pdf",
  "icon": "fx-pdf",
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
  "operationId": "rotate",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "La rotación se suma de forma no destructiva a la orientación original."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "angle",
      "label": "Ángulo en lote (para múltiples PDF)",
      "type": "select",
      "defaultValue": "90",
      "options": [
        {
          "value": "90",
          "label": "90° derecha"
        },
        {
          "value": "180",
          "label": "180° invertir"
        },
        {
          "value": "270",
          "label": "270° izquierda"
        }
      ]
    },
    {
      "key": "pageRange",
      "label": "Rango en lote (vacío = todas)",
      "type": "text",
      "defaultValue": "",
      "placeholder": "Ej. 1-2, 4"
    }
  ],
  "keywords": [
    "rotar páginas pdf",
    "rotar",
    "girar",
    "orientacion",
    "pdf",
    "paginas"
  ]
};

export const PDF_ROTATE_MANIFEST: FeatureManifest = {
  id: 'pdf-rotate',
  title: "Rotar PDF",
  shortDescription: "Gira páginas seleccionadas 90°, 180° o 270° de forma permanente.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-rotate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-rotate.component').then((m) => m.PdfRotateComponent),
};

export const PDF_ROTATE_FEATURE: FeatureEntry = {
  definition: PDF_ROTATE_DEFINITION,
  manifest: PDF_ROTATE_MANIFEST,
};
