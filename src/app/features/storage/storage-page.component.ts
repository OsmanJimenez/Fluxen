import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { BrowserCapabilitiesService } from '../../core/capabilities/browser-capabilities.service';
import { EngineRegistryService } from '../../core/registries/engine-registry.service';
import { ToolRegistryService } from '../../core/registries/tool-registry.service';
import { PreferencesService, StorageSummary } from '../../core/storage/preferences.service';
import { formatBytes } from '../../core/utilities/file-magic';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

@Component({
  selector: 'fx-storage-page',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-stack" style="gap: 0.35rem;">
        <h1>Almacenamiento local e instalación</h1>
        <p class="fx-muted">
          Fluxen funciona 100 % en tu navegador y solo descarga cada motor cuando utilizas su herramienta.
          Tus archivos no se guardan de forma permanente ni se envían a servidores.
        </p>
      </header>

      <section class="fx-card fx-stack">
        <div class="fx-row" style="justify-content: space-between;">
          <h2>Estado local y caché offline</h2>
          <div class="fx-row">
            @if (installPrompt()) {
              <button type="button" atrButton appearance="filled" size="small" (click)="triggerInstall()">
                Instalar Fluxen
              </button>
            }
            <button type="button" atrButton appearance="outlined" size="small" (click)="refreshStorage()">
              Actualizar
            </button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="clearCaches()">
              <atr-icon name="fx-trash" />
              <span>Limpiar caché</span>
            </button>
          </div>
        </div>

        @if (statusMessage()) {
          <div class="fx-alert fx-alert--success">{{ statusMessage() }}</div>
        }

        <div class="fx-stats-grid">
          <div class="fx-stat">
            <span>Estado de conexión</span>
            <strong>{{ capabilities.online() ? 'En línea' : 'Sin conexión (Offline)' }}</strong>
          </div>
          <div class="fx-stat">
            <span>Espacio observado en navegador</span>
            <strong class="fx-mono">
              {{ storage()?.usageBytes !== null && storage()?.usageBytes !== undefined ? formatSize(storage()!.usageBytes!) : 'No reportado' }}
            </strong>
          </div>
          <div class="fx-stat">
            <span>Herramientas compatibles offline</span>
            <strong class="fx-mono">{{ offlineToolsCount }} / {{ totalToolsCount }}</strong>
          </div>
          <div class="fx-stat">
            <span>Instalación como aplicación</span>
            <strong>{{ isStandalone ? 'Instalada (PWA)' : installPrompt() ? 'Lista para instalar' : 'Disponible desde el menú del navegador' }}</strong>
          </div>
        </div>

        @if (!isStandalone && !installPrompt()) {
          <div class="fx-alert fx-alert--info">
            Para instalar Fluxen como aplicación de escritorio o móvil, usa la opción «Instalar aplicación» o «Añadir a pantalla de inicio» del menú de tu navegador.
          </div>
        }
      </section>

      <details class="fx-card fx-diag">
        <summary>Diagnóstico técnico avanzado (motores, licencias y capacidades del navegador)</summary>

        <div class="fx-stack" style="margin-top: 1rem;">
          <h3>Motores registrados ({{ engines.descriptors.length }})</h3>
          <div class="fx-table-wrap">
            <table class="fx-table">
              <thead>
                <tr>
                  <th>Motor</th>
                  <th>Licencia</th>
                  <th>Ejecución</th>
                  <th>Descarga est.</th>
                  <th>COOP/COEP</th>
                  <th>Estado actual</th>
                </tr>
              </thead>
              <tbody>
                @for (engine of engines.descriptors; track engine.id) {
                  <tr>
                    <td>
                      <strong>{{ engine.name }}</strong>
                      <div class="fx-muted">{{ engine.description }}</div>
                    </td>
                    <td class="fx-mono">{{ engine.license }}</td>
                    <td class="fx-mono">{{ engine.runtime }}</td>
                    <td class="fx-mono">{{ engine.estimatedDownloadKb === 0 ? '0 KB (Nativo)' : '~' + engine.estimatedDownloadKb + ' KB' }}</td>
                    <td>
                      <atr-badge [tone]="engine.requiresCrossOriginIsolation ? 'warning' : 'success'" appearance="soft" size="small">
                        {{ engine.requiresCrossOriginIsolation ? 'Requerido' : 'No requerido' }}
                      </atr-badge>
                    </td>
                    <td>
                      <atr-badge [tone]="isLoaded(engine.id) ? 'primary' : 'neutral'" appearance="soft" size="small">
                        {{ isLoaded(engine.id) ? 'Cargado en sesión' : 'Bajo demanda' }}
                      </atr-badge>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <h3>Capacidades detectadas en este navegador</h3>
          <div class="fx-cap-grid">
            @for (cap of capabilityItems; track cap.label) {
              <div class="fx-cap-item">
                <span>{{ cap.label }}</span>
                <atr-badge [tone]="cap.supported ? 'success' : 'neutral'" appearance="soft" size="small">
                  {{ cap.supported ? 'Disponible' : 'No disponible' }}
                </atr-badge>
              </div>
            }
          </div>
        </div>
      </details>
    </div>
  `,
  styles: `
    h1 {
      margin: 0;
      font-size: clamp(1.3rem, 2.4vw, 1.65rem);
    }

    h2,
    h3 {
      margin: 0;
      font-size: 1rem;
    }

    .fx-muted {
      margin: 0;
      color: var(--fx-text-muted);
      font-size: 0.85rem;
    }

    .fx-stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
      gap: 0.75rem;
    }

    .fx-stat {
      padding: 0.8rem 0.95rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      display: flex;
      flex-direction: column;
      gap: 0.2rem;

      span {
        font-size: 0.78rem;
        color: var(--fx-text-muted);
      }

      strong {
        font-size: 0.98rem;
      }
    }

    .fx-diag summary {
      cursor: pointer;
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--fx-text);
    }

    .fx-table-wrap {
      overflow-x: auto;
    }

    .fx-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.84rem;

      th,
      td {
        text-align: left;
        padding: 0.6rem 0.7rem;
        border-bottom: 1px solid var(--fx-border);
      }

      th {
        background: var(--fx-bg-subtle);
        color: var(--fx-text-muted);
      }
    }

    .fx-cap-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 0.65rem;
    }

    .fx-cap-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.62rem 0.8rem;
      border-radius: var(--fx-radius-sm);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      font-size: 0.85rem;
      font-weight: 500;
    }
  `,
})
export class StoragePageComponent implements OnInit, OnDestroy {
  readonly capabilities = inject(BrowserCapabilitiesService);
  readonly engines = inject(EngineRegistryService);
  private readonly tools = inject(ToolRegistryService);
  private readonly preferences = inject(PreferencesService);

  readonly storage = signal<StorageSummary | null>(null);
  readonly statusMessage = signal<string | null>(null);
  readonly installPrompt = signal<BeforeInstallPromptEvent | null>(null);

  readonly totalToolsCount = this.tools.getAvailableTools().length;
  readonly offlineToolsCount = this.tools.getAvailableTools().filter((t) => t.offlineCapable).length;
  readonly isStandalone =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;

  private readonly onBeforeInstall = (event: Event) => {
    event.preventDefault();
    this.installPrompt.set(event as BeforeInstallPromptEvent);
  };

  readonly capabilityItems = [
    { label: 'WebAssembly', supported: this.capabilities.capabilities.webAssembly },
    { label: 'Web Workers', supported: this.capabilities.capabilities.webWorkers },
    { label: 'Web Crypto API', supported: this.capabilities.capabilities.webCrypto },
    { label: 'WebCodecs (Video/Audio)', supported: this.capabilities.capabilities.webCodecs },
    { label: 'OffscreenCanvas', supported: this.capabilities.capabilities.offscreenCanvas },
    { label: 'Web Audio API', supported: this.capabilities.capabilities.webAudio },
    { label: 'WebGPU', supported: this.capabilities.capabilities.webGpu },
    { label: 'OPFS (Almacenamiento)', supported: this.capabilities.capabilities.opfs },
    { label: 'Service Worker (PWA)', supported: this.capabilities.capabilities.serviceWorker },
    { label: 'Aislamiento Cross-Origin', supported: this.capabilities.capabilities.crossOriginIsolated },
  ];

  async ngOnInit(): Promise<void> {
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeinstallprompt', this.onBeforeInstall);
    }
    await this.refreshStorage();
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeinstallprompt', this.onBeforeInstall);
    }
  }

  async triggerInstall(): Promise<void> {
    const evt = this.installPrompt();
    if (!evt) return;
    await evt.prompt();
    const choice = await evt.userChoice;
    this.installPrompt.set(null);
    if (choice.outcome === 'accepted') {
      this.statusMessage.set('Instalación de Fluxen aceptada.');
    }
  }

  async refreshStorage(): Promise<void> {
    this.storage.set(await this.preferences.inspectLocalStorage());
  }

  async clearCaches(): Promise<void> {
    const deleted = await this.preferences.clearCaches();
    this.statusMessage.set(
      deleted > 0
        ? `Se eliminaron ${deleted} caché(s) locales correctamente.`
        : 'No había cachés locales activas para limpiar.'
    );
    await this.refreshStorage();
  }

  isLoaded(id: string): boolean {
    return (this.engines.getLoadedEngineIds() as readonly string[]).includes(id);
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }
}
