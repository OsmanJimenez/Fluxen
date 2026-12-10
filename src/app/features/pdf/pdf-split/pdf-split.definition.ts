import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_SPLIT_DEFINITION: ToolDefinition = {
  "id": "pdf-split",
  "name": "Dividir PDF",
  "shortDescription": "Selecciona páginas visualmente, por rangos o en bloques fijos para extraer nuevos PDF.",
  "description": "Previsualiza las páginas de un PDF y extrae únicamente las seleccionadas, bloques de N páginas o archivos individuales.",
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
  "maxFiles": 1,
  "engineId": "pdf-lib",
  "operationId": "split",
  "operationType": "extract",
  "fidelity": "lossless",
  "limitations": [
    "Los rangos fuera del total de páginas se ignoran automáticamente."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "mode",
      "label": "Modo de extracción",
      "type": "select",
      "defaultValue": "range",
      "options": [
        {
          "value": "range",
          "label": "Extraer páginas seleccionadas / rango en un PDF"
        },
        {
          "value": "chunk",
          "label": "Dividir en bloques de N páginas"
        },
        {
          "value": "each",
          "label": "Crear un PDF por cada página"
        }
      ]
    },
    {
      "key": "pageRange",
      "label": "Rango manual opcional (ej. 1-3, 5)",
      "type": "text",
      "defaultValue": "",
      "placeholder": "Si dejas vacío, usa tu selección visual"
    },
    {
      "key": "chunkSize",
      "label": "Páginas por bloque (solo modo bloques)",
      "type": "number",
      "defaultValue": 5,
      "min": 1,
      "max": 500,
      "step": 1
    }
  ],
  "keywords": [
    "dividir",
    "separar",
    "extraer",
    "paginas",
    "split",
    "pdf"
  ]
};

export const PDF_SPLIT_MANIFEST: FeatureManifest = {
  id: 'pdf-split',
  title: "Dividir PDF",
  shortDescription: "Selecciona páginas visualmente, por rangos o en bloques fijos para extraer nuevos PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-split',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-split.component').then((m) => m.PdfSplitComponent),
};

export const PDF_SPLIT_FEATURE: FeatureEntry = {
  definition: PDF_SPLIT_DEFINITION,
  manifest: PDF_SPLIT_MANIFEST,
};
