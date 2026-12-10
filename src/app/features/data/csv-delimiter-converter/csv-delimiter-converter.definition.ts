import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CSV_DELIMITER_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "csv-delimiter-converter",
  "name": "CSV Delimiter Conversor",
  "shortDescription": "CSV Delimiter Conversor: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "CSV Delimiter Conversor: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "category": "data",
  "icon": "fx-data",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".csv,.tsv,.json,.txt",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "data-studio",
  "operationId": "csv-delimiter-converter",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "csv",
    "delimiter",
    "converter",
    "csv delimiter converter",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const CSV_DELIMITER_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'csv-delimiter-converter',
  title: "CSV Delimiter Conversor",
  shortDescription: "CSV Delimiter Conversor: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/csv-delimiter-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./csv-delimiter-converter.component').then((m) => m.CsvDelimiterConverterComponent),
};

export const CSV_DELIMITER_CONVERTER_FEATURE: FeatureEntry = {
  definition: CSV_DELIMITER_CONVERTER_DEFINITION,
  manifest: CSV_DELIMITER_CONVERTER_MANIFEST,
};
