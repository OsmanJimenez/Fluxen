import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WEEK_NUMBER_DEFINITION: ToolDefinition = {
  "id": "week-number",
  "name": "Week Number",
  "shortDescription": "Week Number ISO week number, day of year and week date ranges",
  "description": "Week Number ISO week number, day of year and week date ranges",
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
  "operationId": "week-number",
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
    "week",
    "number",
    "week number",
    "utilities"
  ]
};

export const WEEK_NUMBER_MANIFEST: FeatureManifest = {
  id: 'week-number',
  title: "Week Number",
  shortDescription: "Week Number ISO week number, day of year and week date ranges",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/week-number',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./week-number.component').then((m) => m.WeekNumberComponent),
};

export const WEEK_NUMBER_FEATURE: FeatureEntry = {
  definition: WEEK_NUMBER_DEFINITION,
  manifest: WEEK_NUMBER_MANIFEST,
};
