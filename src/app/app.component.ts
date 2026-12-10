import { ChangeDetectionStrategy, Component, computed, inject, isDevMode, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCommand, AtralumeCommandPalette } from '@osmanjimenez/atralume/command-palette';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeIconButton } from '@osmanjimenez/atralume/icon-button';
import { AtralumeKbd } from '@osmanjimenez/atralume/kbd';
import { AtralumeTooltip } from '@osmanjimenez/atralume/tooltip';
import { BrowserCapabilitiesService } from './core/capabilities/browser-capabilities.service';
import { ToolRegistryService } from './core/registries/tool-registry.service';
import { PreferencesService } from './core/storage/preferences.service';

@Component({
  selector: 'fx-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    AtralumeButton,
    AtralumeIcon,
    AtralumeIconButton,
    AtralumeTooltip,
    AtralumeBadge,
    AtralumeKbd,
    AtralumeCommandPalette,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-shell" [class.fx-shell--embedded]="isOrbitEmbedded">
      @if (!isOrbitEmbedded) {
        <header class="fx-topbar">
          <div class="fx-topbar__inner">
            <a routerLink="/" class="fx-brand" aria-label="Fluxen Inicio">
              <span class="fx-brand__mark" aria-hidden="true">F</span>
              <span class="fx-brand__text">
                <strong>Fluxen</strong>
                <small>Suite digital local</small>
              </span>
            </a>

            <nav class="fx-nav" aria-label="Navegación principal">
              <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">
                Inicio
              </a>
              <a routerLink="/catalog" routerLinkActive="is-active">
                Catálogo
              </a>
              <a routerLink="/pipelines" routerLinkActive="is-active">
                Flujos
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
              <button
                type="button"
                atrButton
                appearance="outlined"
                size="small"
                aria-label="Abrir paleta de comandos (Ctrl+K)"
                (click)="paletteOpened.set(true)"
              >
                <atr-icon name="fx-search" />
                <span class="fx-cmd-label">Buscar</span>
                <kbd atrKbd size="small">Ctrl+K</kbd>
              </button>

              <atr-badge
                [tone]="capabilities.online() ? 'success' : 'warning'"
                appearance="soft"
                size="small"
                class="fx-local-badge"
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
      }

      <main class="fx-main">
        <router-outlet />
      </main>

      @if (!isOrbitEmbedded) {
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
                  Osman Jimenez
                </a>
              </span>
              <span class="fx-mono">v1.0.0</span>
            </span>
          </div>
        </footer>
      }

      <atr-command-palette
        label="Buscar entre {{ registry.getAvailableTools().length }} herramientas de Fluxen"
        [commands]="paletteCommands()"
        [recentCommands]="recentPaletteCommands()"
        [(opened)]="paletteOpened"
        [shortcut]="{ key: 'k', modifier: 'either' }"
        (invoked)="onCommandInvoked($event)"
      />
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
  readonly registry = inject(ToolRegistryService);
  private readonly router = inject(Router);
  readonly devMode = isDevMode();
  readonly currentYear = new Date().getFullYear();
  readonly paletteOpened = signal(false);
  readonly isOrbitEmbedded =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('embed') === 'orbit';

  readonly paletteCommands = computed<readonly AtralumeCommand<string>[]>(() => {
    const navCommands: AtralumeCommand<string>[] = [
      { id: 'nav-home', label: 'Ir a Inicio', value: '/', group: 'Navegación', keywords: ['home', 'inicio'] },
      { id: 'nav-catalog', label: 'Explorar catálogo completo', value: '/catalog', group: 'Navegación', keywords: ['catalogo', 'todas', 'herramientas'] },
      { id: 'nav-pipelines', label: 'Abrir flujos combinables', value: '/pipelines', group: 'Navegación', keywords: ['pipelines', 'flujos'] },
      { id: 'nav-storage', label: 'Almacenamiento y modo offline', value: '/storage', group: 'Navegación', keywords: ['storage', 'cache', 'offline'] },
    ];
    const toolCommands: AtralumeCommand<string>[] = this.registry.getAvailableTools().map((t) => ({
      id: t.id,
      label: t.name,
      value: `/tool/${t.id}`,
      group: this.registry.getCategoryMeta(t.category)?.label ?? t.category,
      keywords: [...t.keywords, t.shortDescription, t.id.replace(/-/g, ' ')],
    }));
    return [...navCommands, ...toolCommands];
  });

  readonly recentPaletteCommands = computed<readonly AtralumeCommand<string>[]>(() =>
    this.preferences
      .recentToolIds()
      .slice(0, 6)
      .map((id) => this.registry.getTool(id))
      .filter((t): t is NonNullable<typeof t> => Boolean(t && t.availability === 'available'))
      .map((t) => ({
        id: `recent-${t.id}`,
        label: t.name,
        value: `/tool/${t.id}`,
        group: 'Recientes',
      })),
  );

  onCommandInvoked(cmd: AtralumeCommand<string>): void {
    if (cmd.value.startsWith('/tool/')) {
      this.preferences.recordRecent(cmd.value.slice('/tool/'.length));
    }
    void this.router.navigateByUrl(cmd.value);
  }

  readonly themeTooltip = computed(() => {
    const t = this.preferences.theme();
    if (t === 'light') return 'Tema claro (clic para cambiar a oscuro)';
    if (t === 'dark') return 'Tema oscuro (clic para cambiar a sistema)';
    return 'Tema del sistema (clic para cambiar a claro)';
  });
}
