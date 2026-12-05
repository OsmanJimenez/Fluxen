import { ChangeDetectionStrategy, Component, computed, inject, isDevMode } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeIconButton } from '@osmanjimenez/atralume/icon-button';
import { AtralumeTooltip } from '@osmanjimenez/atralume/tooltip';
import { BrowserCapabilitiesService } from './core/capabilities/browser-capabilities.service';
import { PreferencesService } from './core/storage/preferences.service';

@Component({
  selector: 'fx-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    AtralumeIcon,
    AtralumeIconButton,
    AtralumeTooltip,
    AtralumeBadge,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-shell">
      <header class="fx-topbar">
        <div class="fx-topbar__inner">
          <a routerLink="/" class="fx-brand" aria-label="Fluxen Inicio">
            <span class="fx-brand__mark" aria-hidden="true">F</span>
            <span class="fx-brand__text">
              <strong>Fluxen</strong>
              <small>Transform. Optimize. Create.</small>
            </span>
          </a>

          <nav class="fx-nav" aria-label="Navegación principal">
            <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">
              Herramientas
            </a>
            <a routerLink="/storage" routerLinkActive="is-active">
              Almacenamiento
            </a>
            @if (devMode) {
              <a routerLink="/playground" routerLinkActive="is-active">
                Playground
              </a>
            }
          </nav>

          <div class="fx-topbar__actions">
            <atr-badge
              [tone]="capabilities.online() ? 'success' : 'warning'"
              appearance="soft"
              size="small"
            >
              {{ capabilities.online() ? '100 % Local' : 'Sin conexión' }}
            </atr-badge>

            <button
              type="button"
              atrIconButton
              [atrTooltip]="themeTooltip()"
              tooltipId="fx-theme-toggle-tip"
              [attr.aria-label]="themeTooltip()"
              (click)="preferences.cycleTheme()"
            >
              <atr-icon [name]="preferences.theme() === 'dark' ? 'fx-moon' : 'fx-sun'" />
            </button>
          </div>
        </div>
      </header>

      <main class="fx-main">
        <router-outlet />
      </main>

      <footer class="fx-footer">
        <div class="fx-footer__inner">
          <span>
            <strong>Fluxen</strong> · Procesamiento 100 % en tu navegador · Cero envíos a servidores · Sin cuentas ni telemetría.
          </span>
          <span class="fx-footer__meta">
            <span>
              © {{ currentYear }} Fluxen · Desarrollado por
              <a
                class="fx-footer__link"
                href="https://osmanjimenez.dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Osman Jiménez
              </a>
            </span>
            <span class="fx-mono">v0.2.0</span>
          </span>
        </div>
      </footer>
    </div>
  `,
  styles: `
    .fx-shell {
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
    }

    .fx-topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: color-mix(in srgb, var(--fx-bg-elevated) 92%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--fx-border);
    }

    .fx-topbar__inner {
      max-width: 1360px;
      margin: 0 auto;
      padding: 0.6rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .fx-brand {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      text-decoration: none;
      color: var(--fx-text);
    }

    .fx-brand__mark {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--fx-accent);
      color: var(--fx-accent-contrast);
      display: inline-grid;
      place-items: center;
      font-weight: 800;
      font-size: 1.05rem;
    }

    .fx-brand__text {
      display: flex;
      flex-direction: column;
      line-height: 1.15;

      strong {
        font-size: 1rem;
        letter-spacing: -0.02em;
      }

      small {
        font-size: 0.72rem;
        color: var(--fx-text-muted);
      }
    }

    .fx-nav {
      display: flex;
      align-items: center;
      gap: 0.25rem;

      a {
        text-decoration: none;
        color: var(--fx-text-muted);
        font-weight: 600;
        font-size: 0.88rem;
        padding: 0.45rem 0.78rem;
        border-radius: var(--fx-radius-sm);
        transition: background var(--fx-motion-fast) var(--fx-ease), color var(--fx-motion-fast) var(--fx-ease);

        &:hover {
          background: var(--fx-bg-subtle);
          color: var(--fx-text);
        }

        &.is-active {
          background: var(--fx-accent-soft);
          color: var(--fx-accent);
        }
      }
    }

    .fx-topbar__actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .fx-main {
      flex: 1 0 auto;
    }

    .fx-footer {
      border-top: 1px solid var(--fx-border);
      background: var(--fx-bg-elevated);
      margin-top: auto;
    }

    .fx-footer__inner {
      max-width: 1360px;
      margin: 0 auto;
      padding: 0.85rem 1.25rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 1rem;
      font-size: 0.8rem;
      color: var(--fx-text-muted);
    }

    .fx-footer__meta {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
    }

    .fx-footer__link {
      color: var(--fx-text);
      font-weight: 600;
      text-decoration: none;

      &:hover {
        color: var(--fx-accent);
        text-decoration: underline;
      }
    }

    @media (max-width: 720px) {
      .fx-brand__text small {
        display: none;
      }
      .fx-topbar__inner {
        padding: 0.55rem 0.85rem;
      }
      .fx-nav a {
        padding: 0.4rem 0.55rem;
        font-size: 0.82rem;
      }
    }
  `,
})
export class AppComponent {
  readonly capabilities = inject(BrowserCapabilitiesService);
  readonly preferences = inject(PreferencesService);
  readonly devMode = isDevMode();
  readonly currentYear = new Date().getFullYear();

  readonly themeTooltip = computed(() => {
    const t = this.preferences.theme();
    if (t === 'light') return 'Tema claro (clic para cambiar a oscuro)';
    if (t === 'dark') return 'Tema oscuro (clic para cambiar a sistema)';
    return 'Tema del sistema (clic para cambiar a claro)';
  });
}
