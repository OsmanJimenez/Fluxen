import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Fluxen — Universal Local File Processing Suite',
  },
  {
    path: 'tool/:id',
    loadComponent: () =>
      import('./workspace/tool-workspace.component').then((m) => m.ToolWorkspaceComponent),
    title: 'Espacio de trabajo — Fluxen',
  },
  {
    path: 'storage',
    loadComponent: () =>
      import('./features/storage/storage-page.component').then((m) => m.StoragePageComponent),
    title: 'Almacenamiento y motores — Fluxen',
  },
  {
    path: 'playground',
    loadComponent: () =>
      import('./playground/playground.component').then((m) => m.PlaygroundComponent),
    title: 'Playground — Fluxen',
  },
  {
    path: '**',
    redirectTo: '',
  },
];

