import { FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const JSON_FORMATTER_MANIFEST: FeatureManifest = {
  id: 'json-formatter',
  title: 'Formateador y validador JSON',
  shortDescription: 'Formatea, minifica, ordena claves y valida JSON con diagnóstico de errores de sintaxis.',
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/json-formatter',
  capabilities: { preview: true, batch: false, pipeline: true, offline: true },
  loadComponent: () =>
    import('./json-formatter.component').then((m) => m.JsonFormatterComponent),
};
