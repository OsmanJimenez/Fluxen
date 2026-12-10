import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_TO_JSON_DEFINITION: ToolDefinition = {
  "id": "csv-to-json",
  "name": "CSV a JSON",
  "shortDescription": "Previsualiza tablas CSV y conviértelas en arreglos JSON estructurados.",
  "description": "Inspecciona filas y columnas de tu CSV antes de convertirlo a JSON según RFC 4180.",
  "category": "data",
  "icon": "fx-data",
  "inputFormats": [
    "csv"
  ],
  "acceptAttribute": ".csv,text/csv",
  "outputFormats": [
    "json"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "papaparse",
  "operationId": "csv-to-json",
  "operationType": "convert",
  "fidelity": "lossless",
  "limitations": [
    "Asume codificación UTF-8."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "hasHeader",
      "label": "Primera fila contiene encabezados",
      "type": "boolean",
      "defaultValue": true
    },
    {
      "key": "dynamicTyping",
      "label": "Convertir números y booleanos automáticamente",
      "type": "boolean",
      "defaultValue": true
    },
    {
      "key": "pretty",
      "label": "Formatear JSON con sangría",
      "type": "boolean",
      "defaultValue": true
    }
  ],
  "keywords": [
    "csv",
    "json",
    "tabla",
    "datos",
    "convertir"
  ]
};

export const CSV_TO_JSON_MANIFEST: FeatureManifest = {
  id: 'csv-to-json',
  title: "CSV a JSON",
  shortDescription: "Previsualiza tablas CSV y conviértelas en arreglos JSON estructurados.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-to-json',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-to-json.component').then((m) => m.CsvToJsonComponent),
};

export const CSV_TO_JSON_FEATURE: FeatureEntry = {
  definition: CSV_TO_JSON_DEFINITION,
  manifest: CSV_TO_JSON_MANIFEST,
};
