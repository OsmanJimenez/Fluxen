import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SALARY_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "salary-calculator",
  "name": "Hourly ↔ Annual Salario",
  "shortDescription": "Hourly ↔ Annual Salario: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Hourly ↔ Annual Salario: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "category": "utilities",
  "icon": "fx-calculator",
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
  "operationId": "salary-calculator",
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
    "salary",
    "calculator",
    "hourly ↔ annual salary",
    "utilities"
  ]
};

export const SALARY_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'salary-calculator',
  title: "Hourly ↔ Annual Salario",
  shortDescription: "Hourly ↔ Annual Salario: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/salary-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./salary-calculator.component').then((m) => m.SalaryCalculatorComponent),
};

export const SALARY_CALCULATOR_FEATURE: FeatureEntry = {
  definition: SALARY_CALCULATOR_DEFINITION,
  manifest: SALARY_CALCULATOR_MANIFEST,
};
