import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GIT_COMMANDS_DEFINITION: ToolDefinition = {
  "id": "git-commands",
  "name": "Git Command Reference",
  "shortDescription": "Git Command Reference Everyday git commands, with undo recipes",
  "description": "Git Command Reference Everyday git commands, with undo recipes",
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
  "operationId": "git-commands",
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
    "git",
    "commands",
    "git command reference",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const GIT_COMMANDS_MANIFEST: FeatureManifest = {
  id: 'git-commands',
  title: "Git Command Reference",
  shortDescription: "Git Command Reference Everyday git commands, with undo recipes",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/git-commands',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./git-commands.component').then((m) => m.GitCommandsComponent),
};

export const GIT_COMMANDS_FEATURE: FeatureEntry = {
  definition: GIT_COMMANDS_DEFINITION,
  manifest: GIT_COMMANDS_MANIFEST,
};
