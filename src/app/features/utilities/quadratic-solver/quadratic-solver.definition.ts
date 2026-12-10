import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const QUADRATIC_SOLVER_DEFINITION: ToolDefinition = {
  "id": "quadratic-solver",
  "name": "Ecuación cuadrática Equation Solucionador",
  "shortDescription": "Ecuación cuadrática Equation Solucionador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Ecuación cuadrática Equation Solucionador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "quadratic-solver",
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
    "quadratic",
    "solver",
    "quadratic equation solver",
    "utilities"
  ]
};

export const QUADRATIC_SOLVER_MANIFEST: FeatureManifest = {
  id: 'quadratic-solver',
  title: "Ecuación cuadrática Equation Solucionador",
  shortDescription: "Ecuación cuadrática Equation Solucionador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/quadratic-solver',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./quadratic-solver.component').then((m) => m.QuadraticSolverComponent),
};

export const QUADRATIC_SOLVER_FEATURE: FeatureEntry = {
  definition: QUADRATIC_SOLVER_DEFINITION,
  manifest: QUADRATIC_SOLVER_MANIFEST,
};
