import { isDevMode } from '@angular/core';
import { Routes } from '@angular/router';
import { buildFeatureRoutes } from './core/routing/feature-routes';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Fluxen — Centro de productividad digital local',
  },
  {
    path: 'catalog',
    loadComponent: () =>
      import('./features/catalog/catalog.component').then((m) => m.CatalogComponent),
    title: 'Catálogo de herramientas — Fluxen',
  },
  ...buildFeatureRoutes(),
  {
    path: 'tool/:id',
    loadComponent: () =>
      import('./workspace/tool-workspace.component').then((m) => m.ToolWorkspaceComponent),
    title: 'Espacio de trabajo — Fluxen',
  },
  {
    path: 'pipelines',
    loadComponent: () =>
      import('./features/pipelines/pipeline-studio.component').then((m) => m.PipelineStudioComponent),
    title: 'Flujos combinables — Fluxen',
  },
  {
    path: 'storage',
    loadComponent: () =>
      import('./features/storage/storage-page.component').then((m) => m.StoragePageComponent),
    title: 'Almacenamiento y modo offline — Fluxen',
  },
  ...(isDevMode()
    ? [
        {
          path: 'playground',
          loadComponent: () =>
            import('./playground/playground.component').then((m) => m.PlaygroundComponent),
          title: 'Playground (Desarrollo) — Fluxen',
        },
      ]
    : []),
  {
    path: '**',
    redirectTo: '',
  },
];
