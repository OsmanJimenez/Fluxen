import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TSV_TO_CSV_DEFINITION: ToolDefinition = {
  "id": "tsv-to-csv",
  "name": "TSV a CSV",
  "shortDescription": "TSV a CSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  "description": "TSV a CSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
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
  "operationId": "tsv-to-csv",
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
    "tsv",
    "to",
    "csv",
    "tsv to csv",
    "data"
  ],
  "sampleInput": "nombre,rol,ciudad,horas\nSofía,Frontend,Bogotá,40\nMateo,Backend,Madrid,35\nSofía,Frontend,Bogotá,40"
};

export const TSV_TO_CSV_MANIFEST: FeatureManifest = {
  id: 'tsv-to-csv',
  title: "TSV a CSV",
  shortDescription: "TSV a CSV: convierte, valida y analiza datos estructurados con vista previa y exportación directa.",
  category: 'data',
  experienceKind: 'transformer',
  route: 'tool/tsv-to-csv',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./tsv-to-csv.component').then((m) => m.TsvToCsvComponent),
};

export const TSV_TO_CSV_FEATURE: FeatureEntry = {
  definition: TSV_TO_CSV_DEFINITION,
  manifest: TSV_TO_CSV_MANIFEST,
};
