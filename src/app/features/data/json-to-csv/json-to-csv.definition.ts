import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_TO_CSV_DEFINITION: ToolDefinition = {
  "id": "json-to-csv",
  "name": "JSON a CSV",
  "shortDescription": "JSON a CSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "JSON a CSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "category": "data",
  "icon": "fx-data",
  "inputFormats": [
    "json"
  ],
  "acceptAttribute": ".json,application/json",
  "outputFormats": [
    "csv"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "papaparse",
  "operationId": "json-to-csv",
  "operationType": "convert",
  "fidelity": "structural",
  "qualityLossWarning": "Objetos o arreglos anidados se serializan como texto JSON dentro de su columna.",
  "limitations": [
    "El archivo debe contener JSON válido (arreglo de objetos u objeto raíz)."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [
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
        },
        {
          "value": "\t",
          "label": "Tabulador (TSV)"
        }
      ]
    }
  ],
  "keywords": [
    "json",
    "csv",
    "excel",
    "datos",
    "tabla",
    "exportar"
  ]
};

export const JSON_TO_CSV_MANIFEST: FeatureManifest = {
  id: 'json-to-csv',
  title: "JSON a CSV",
  shortDescription: "JSON a CSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/json-to-csv',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./json-to-csv.component').then((m) => m.JsonToCsvComponent),
};

export const JSON_TO_CSV_FEATURE: FeatureEntry = {
  definition: JSON_TO_CSV_DEFINITION,
  manifest: JSON_TO_CSV_MANIFEST,
};
