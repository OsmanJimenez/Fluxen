import { Routes } from '@angular/router';
import { FEATURE_MANIFESTS } from '../catalog/feature-manifests';

export function buildFeatureRoutes(): Routes {
  return FEATURE_MANIFESTS.map((manifest) => ({
    path: manifest.route,
    loadComponent: manifest.loadComponent,
    title: `${manifest.title} — Fluxen`,
  }));
}
