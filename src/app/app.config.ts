import {
  ApplicationConfig,
  isDevMode,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { provideAtralume } from '@osmanjimenez/atralume';
import {
  ATRALUME_BUILTIN_ICONS,
  provideAtralumeIcons,
} from '@osmanjimenez/atralume/icon';
import { routes } from './app.routes';
import { FLUXEN_ICONS } from './core/icons/fluxen-icons';

const builtinNames = new Set<string>(ATRALUME_BUILTIN_ICONS.map((icon) => icon.name));
const customIcons = FLUXEN_ICONS.filter((icon) => !builtinNames.has(icon.name));

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withHashLocation()),
    provideAtralume(),
    provideAtralumeIcons([...ATRALUME_BUILTIN_ICONS, ...customIcons]),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};

