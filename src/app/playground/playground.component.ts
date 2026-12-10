import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeEmptyState } from '@osmanjimenez/atralume/empty-state';
import { AtralumeFileUpload } from '@osmanjimenez/atralume/file-upload';
import { AtralumeKbd } from '@osmanjimenez/atralume/kbd';
import { AtralumeProgressBar } from '@osmanjimenez/atralume/progress';
import { EngineRegistryService } from '../core/registries/engine-registry.service';
import { FormatRegistryService } from '../core/registries/format-registry.service';
import { ToolRegistryService } from '../core/registries/tool-registry.service';
import { PreferencesService } from '../core/storage/preferences.service';

@Component({
  selector: 'fx-playground',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    AtralumeButton,
    AtralumeBadge,
    AtralumeProgressBar,
    AtralumeEmptyState,
    AtralumeFileUpload,
    AtralumeCopyButton,
    AtralumeKbd,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-row" style="justify-content: space-between;">
        <div class="fx-stack" style="gap: 0.25rem;">
          <h1>Fluxen Playground — Validación Atralume y Matriz Real</h1>
          <p class="fx-muted">
            Espacio de verificación visual, de estados de carga, accesibilidad, temas y compatibilidad real de herramientas.
          </p>
        </div>

        <div class="fx-row">
          <button type="button" atrButton appearance="outlined" size="small" (click)="preferences.setTheme('light')">
            Claro
          </button>
          <button type="button" atrButton appearance="outlined" size="small" (click)="preferences.setTheme('dark')">
            Oscuro
          </button>
          <button type="button" atrButton appearance="text" size="small" (click)="preferences.setTheme('system')">
            Sistema
          </button>
        </div>
      </header>

      <section class="fx-card fx-stack">
        <h2>Componentes Atralume y estados</h2>
        <div class="fx-row">
          <button type="button" atrButton appearance="filled">Acción primaria</button>
          <button type="button" atrButton appearance="outlined">Acción secundaria</button>
          <button type="button" atrButton appearance="text">Acción texto</button>
          <button type="button" atrButton appearance="filled" [disabled]="true">Deshabilitado</button>
          <button type="button" atrCopyButton text="fluxen.osmanjimenez.dev">Copiar dominio</button>
        </div>

        <div class="fx-row">
          <atr-badge tone="primary" appearance="soft">Primario</atr-badge>
          <atr-badge tone="success" appearance="soft">Sin pérdida</atr-badge>
          <atr-badge tone="warning" appearance="soft">Estructural</atr-badge>
          <atr-badge tone="error" appearance="soft">Error</atr-badge>
          <atr-badge tone="info" appearance="soft">Info</atr-badge>
          <atr-badge tone="neutral" appearance="outlined">Offline</atr-badge>
        </div>

        <div class="fx-stack" style="gap: 0.5rem;">
          <label for="pg-progress">Progreso determinado ({{ sampleProgress() }}%)</label>
          <input
            id="pg-progress"
            type="range"
            min="0"
            max="100"
            [ngModel]="sampleProgress()"
            (ngModelChange)="sampleProgress.set(+$event)"
          />
          <atr-progress-bar [value]="sampleProgress()" label="Progreso determinado de demostración" />
          <atr-progress-bar [value]="null" label="Progreso indeterminado de demostración" />
        </div>

        <div class="fx-stack" style="gap: 0.5rem;">
          <div class="fx-alert fx-alert--info">Estado informativo: todos los archivos se procesan en tu navegador.</div>
          <div class="fx-alert fx-alert--warning">Estado advertencia: conversión con pérdida o estructural declarada.</div>
          <div class="fx-alert fx-alert--danger">Estado error: el archivo seleccionado está corrupto o no es compatible.</div>
        </div>

        <atr-file-upload
          label="Selector de archivos de demostración"
          [multiple]="true"
          [dropZone]="true"
          [ngModel]="demoFiles()"
          (ngModelChange)="demoFiles.set($event)"
        />

        <atr-empty-state
          title="Estado vacío de ejemplo"
          description="Valida contraste, tipografía y espaciado en modo claro y oscuro."
        />
      </section>

      <section class="fx-card fx-stack">
        <h2>Suite Universal Fluxen ({{ tools.getAvailableTools().length }} herramientas · {{ engines.descriptors.length }} motores)</h2>
        <div class="fx-row">
          @for (cat of tools.categories; track cat.id) {
            <atr-badge tone="info" appearance="soft" size="small">
              {{ cat.label }}: {{ tools.getByCategory(cat.id).length }}
            </atr-badge>
          }
        </div>
        <div class="fx-row">
          <a routerLink="/tool/json-formatter" atrButton appearance="outlined" size="small">Probar JSON Formatter</a>
          <a routerLink="/tool/compound-interest" atrButton appearance="outlined" size="small">Probar Calculadora Interés</a>
          <a routerLink="/tool/qr-generator" atrButton appearance="outlined" size="small">Probar Generador QR</a>
          <a routerLink="/tool/invoice-generator" atrButton appearance="outlined" size="small">Probar Factura PDF</a>
          <a routerLink="/tool/gradient-generator" atrButton appearance="outlined" size="small">Probar Gradiente CSS</a>
          <a routerLink="/pipelines" atrButton appearance="filled" size="small">Probar Pipelines</a>
          <kbd atrKbd size="small">Ctrl+K</kbd>
        </div>
      </section>

      <section class="fx-card fx-stack">
        <h2>Matriz real de conversiones verificadas ({{ formats.conversions.length }} rutas)</h2>
        <div class="fx-table-wrap">
          <table class="fx-table">
            <thead>
              <tr>
                <th>Origen</th>
                <th>Destino</th>
                <th>Herramienta</th>
                <th>Motor</th>
                <th>Fidelidad</th>
              </tr>
            </thead>
            <tbody>
              @for (edge of formats.conversions; track edge.from + edge.to + edge.toolId) {
                <tr>
                  <td class="fx-mono">{{ edge.from.toUpperCase() }}</td>
                  <td class="fx-mono">{{ edge.to.toUpperCase() }}</td>
                  <td>{{ edge.toolId }}</td>
                  <td class="fx-mono">{{ edge.engineId }}</td>
                  <td>
                    <atr-badge
                      [tone]="edge.fidelity === 'lossless' ? 'success' : edge.fidelity === 'structural' ? 'warning' : 'info'"
                      appearance="soft"
                      size="small"
                    >
                      {{ edge.fidelity === 'lossless' ? 'Sin pérdida adicional' : edge.fidelity === 'structural' ? 'Reconstrucción estructural' : 'Con pérdida' }}
                    </atr-badge>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `,
  styles: `
    h1 {
      margin: 0;
      font-size: clamp(1.25rem, 2.3vw, 1.6rem);
    }

    h2 {
      margin: 0;
      font-size: 1rem;
    }

    .fx-muted {
      margin: 0;
      color: var(--fx-text-muted);
      font-size: 0.86rem;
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
        padding: 0.55rem 0.65rem;
        border-bottom: 1px solid var(--fx-border);
      }

      th {
        background: var(--fx-bg-subtle);
        color: var(--fx-text-muted);
      }
    }
  `,
})
export class PlaygroundComponent {
  readonly preferences = inject(PreferencesService);
  readonly formats = inject(FormatRegistryService);
  readonly tools = inject(ToolRegistryService);
  readonly engines = inject(EngineRegistryService);

  readonly sampleProgress = signal(64);
  readonly demoFiles = signal<readonly File[]>([]);
}
