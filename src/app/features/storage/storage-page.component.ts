import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { BrowserCapabilitiesService } from '../../core/capabilities/browser-capabilities.service';
import { EngineRegistryService } from '../../core/registries/engine-registry.service';
import { PreferencesService, StorageSummary } from '../../core/storage/preferences.service';
import { formatBytes } from '../../core/utilities/file-magic';

@Component({
  selector: 'fx-storage-page',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-stack" style="gap: 0.35rem;">
        <h1>Almacenamiento local, motores y capacidades</h1>
        <p class="fx-muted">
          Fluxen descarga motores únicamente bajo demanda y nunca sube tus archivos a servidores externos.
          Aquí puedes auditar capacidades del navegador, motores registrados y caché offline.
        </p>
      </header>

      <section class="fx-card fx-stack">
        <div class="fx-row" style="justify-content: space-between;">
          <h2>Almacenamiento del navegador y caché PWA</h2>
          <div class="fx-row">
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
            <span>Estado de red</span>
            <strong>{{ capabilities.online() ? 'En línea' : 'Sin conexión (Offline)' }}</strong>
          </div>
          <div class="fx-stat">
            <span>Uso estimado</span>
            <strong class="fx-mono">
              {{ storage()?.usageBytes !== null && storage()?.usageBytes !== undefined ? formatSize(storage()!.usageBytes!) : 'No reportado' }}
            </strong>
          </div>
          <div class="fx-stat">
            <span>Cuota disponible</span>
            <strong class="fx-mono">
              {{ storage()?.quotaBytes !== null && storage()?.quotaBytes !== undefined ? formatSize(storage()!.quotaBytes!) : 'No reportado' }}
            </strong>
          </div>
          <div class="fx-stat">
            <span>Entradas en Cache Storage</span>
            <strong class="fx-mono">{{ storage()?.cacheEntryCount ?? 0 }}</strong>
          </div>
        </div>
      </section>

      <section class="fx-card fx-stack">
        <h2>Motores de procesamiento registrados</h2>
        <div class="fx-table-wrap">
          <table class="fx-table">
            <thead>
              <tr>
                <th>Motor</th>
                <th>Licencia</th>
                <th>Ejecución</th>
                <th>Tamaño est.</th>
                <th>COOP/COEP</th>
                <th>Estado en memoria</th>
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
                  <td class="fx-mono">{{ engine.estimatedDownloadKb === 0 ? '0 KB (Nativo)' : engine.estimatedDownloadKb + ' KB' }}</td>
                  <td>
                    <atr-badge [tone]="engine.requiresCrossOriginIsolation ? 'warning' : 'success'" appearance="soft" size="small">
                      {{ engine.requiresCrossOriginIsolation ? 'Requerido' : 'No requerido' }}
                    </atr-badge>
                  </td>
                  <td>
                    <atr-badge [tone]="isLoaded(engine.id) ? 'primary' : 'neutral'" appearance="soft" size="small">
                      {{ isLoaded(engine.id) ? 'Cargado' : 'Bajo demanda' }}
                    </atr-badge>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <section class="fx-card fx-stack">
        <h2>Capacidades detectadas en este navegador</h2>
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
      </section>
    </div>
  `,
  styles: `
    h1 {
      margin: 0;
      font-size: clamp(1.3rem, 2.4vw, 1.65rem);
    }

    h2 {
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
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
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
        font-size: 1rem;
      }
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
        padding: 0.65rem 0.7rem;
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
      padding: 0.65rem 0.8rem;
      border-radius: var(--fx-radius-sm);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      font-size: 0.86rem;
      font-weight: 500;
    }
  `,
})
export class StoragePageComponent implements OnInit {
  readonly capabilities = inject(BrowserCapabilitiesService);
  readonly engines = inject(EngineRegistryService);
  private readonly preferences = inject(PreferencesService);

  readonly storage = signal<StorageSummary | null>(null);
  readonly statusMessage = signal<string | null>(null);

  readonly capabilityItems = [
    { label: 'WebAssembly', supported: this.capabilities.capabilities.webAssembly },
    { label: 'Web Workers', supported: this.capabilities.capabilities.webWorkers },
    { label: 'Web Crypto API', supported: this.capabilities.capabilities.webCrypto },
    { label: 'WebCodecs (Video/Audio)', supported: this.capabilities.capabilities.webCodecs },
    { label: 'OffscreenCanvas', supported: this.capabilities.capabilities.offscreenCanvas },
    { label: 'Web Audio API', supported: this.capabilities.capabilities.webAudio },
    { label: 'WebGPU', supported: this.capabilities.capabilities.webGpu },
    { label: 'OPFS (Storage)', supported: this.capabilities.capabilities.opfs },
    { label: 'Service Worker (PWA)', supported: this.capabilities.capabilities.serviceWorker },
    { label: 'Cross-Origin Isolated', supported: this.capabilities.capabilities.crossOriginIsolated },
  ];

  async ngOnInit(): Promise<void> {
    await this.refreshStorage();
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

