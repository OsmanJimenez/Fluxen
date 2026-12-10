import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const USER_AGENT_DEFINITION: ToolDefinition = {
  "id": "user-agent",
  "name": "User-Agent Inspector",
  "shortDescription": "User-Agent Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "User-Agent Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "user-agent",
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
    "user",
    "agent",
    "user-agent inspector",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const USER_AGENT_MANIFEST: FeatureManifest = {
  id: 'user-agent',
  title: "User-Agent Inspector",
  shortDescription: "User-Agent Inspector: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/user-agent',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./user-agent.component').then((m) => m.UserAgentComponent),
};

export const USER_AGENT_FEATURE: FeatureEntry = {
  definition: USER_AGENT_DEFINITION,
  manifest: USER_AGENT_MANIFEST,
};
