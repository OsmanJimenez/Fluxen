import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const XLSX_TO_CSV_DEFINITION: ToolDefinition = {
  "id": "xlsx-to-csv",
  "name": "XLSX a CSV",
  "shortDescription": "Explora hojas de Excel (.xlsx), selecciona una hoja y exporta a CSV o continúa a JSON.",
  "description": "Previsualiza las hojas y filas de un libro Excel localmente y exporta la hoja seleccionada o todas a CSV.",
  "category": "data",
  "icon": "fx-data",
  "inputFormats": [
    "xlsx"
  ],
  "acceptAttribute": ".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "outputFormats": [
    "csv"
  ],
  "minFiles": 1,
  "maxFiles": 10,
  "engineId": "ooxml-csv",
  "operationId": "xlsx-to-csv",
  "operationType": "convert",
  "fidelity": "structural",
  "qualityLossWarning": "CSV conserva únicamente valores de celdas; estilos, fórmulas y gráficos no se incluyen.",
  "limitations": [
    "Solo admite libros modernos .xlsx (OpenXML)."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
    {
      "key": "sheetMode",
      "label": "Hojas a exportar",
      "type": "select",
      "defaultValue": "selected",
      "options": [
        {
          "value": "selected",
          "label": "Solo la hoja seleccionada en vista previa"
        },
        {
          "value": "all",
          "label": "Todas las hojas (un CSV por hoja)"
        },
        {
          "value": "first",
          "label": "Solo la primera hoja"
        }
      ]
    },
    {
      "key": "delimiter",
      "label": "Delimitador",
      "type": "select",
      "defaultValue": ",",
      "options": [
        {
          "value": ",",
          "label": "Coma (,)"
        },
        {
          "value": ";",
          "label": "Punto y coma (;)"
        }
      ]
    }
  ],
  "keywords": [
    "xlsx",
    "excel",
    "csv",
    "excel a json",
    "hoja",
    "datos",
    "convertir"
  ]
};

export const XLSX_TO_CSV_MANIFEST: FeatureManifest = {
  id: 'xlsx-to-csv',
  title: "XLSX a CSV",
  shortDescription: "Explora hojas de Excel (.xlsx), selecciona una hoja y exporta a CSV o continúa a JSON.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/xlsx-to-csv',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./xlsx-to-csv.component').then((m) => m.XlsxToCsvComponent),
};

export const XLSX_TO_CSV_FEATURE: FeatureEntry = {
  definition: XLSX_TO_CSV_DEFINITION,
  manifest: XLSX_TO_CSV_MANIFEST,
};
