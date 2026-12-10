import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DPI_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "dpi-calculator",
  "name": "DPI & Print Tamaño",
  "shortDescription": "DPI & Print Tamaño: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "DPI & Print Tamaño: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "category": "design",
  "icon": "fx-design",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "dpi-calculator",
  "operationType": "calculate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "dpi",
    "calculator",
    "dpi & print size",
    "design"
  ]
};

export const DPI_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'dpi-calculator',
  title: "DPI & Print Tamaño",
  shortDescription: "DPI & Print Tamaño: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'calculator',
  route: 'tool/dpi-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./dpi-calculator.component').then((m) => m.DpiCalculatorComponent),
};

export const DPI_CALCULATOR_FEATURE: FeatureEntry = {
  definition: DPI_CALCULATOR_DEFINITION,
  manifest: DPI_CALCULATOR_MANIFEST,
};
