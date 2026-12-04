import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeEmptyState } from '@osmanjimenez/atralume/empty-state';
import { AtralumeFileUpload } from '@osmanjimenez/atralume/file-upload';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeProgressBar } from '@osmanjimenez/atralume/progress';
import { BrowserCapabilitiesService } from '../core/capabilities/browser-capabilities.service';
import { ProcessingOutputItem } from '../core/models/task.model';
import { ToolDefinition } from '../core/models/tool.model';
import { ProcessingOrchestratorService } from '../core/processing/processing-orchestrator.service';
import { EngineRegistryService } from '../core/registries/engine-registry.service';
import { ToolRegistryService } from '../core/registries/tool-registry.service';
import { formatBytes } from '../core/utilities/file-magic';
import { FileInspectionEntry } from '../engines/utilities/file-inspector.engine';
import { FileHashEntry } from '../engines/utilities/web-crypto.engine';
import { WorkspaceHandoffService } from './workspace-handoff.service';

@Component({
  selector: 'fx-tool-workspace',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    AtralumeButton,
    AtralumeIcon,
    AtralumeBadge,
    AtralumeFileUpload,
    AtralumeProgressBar,
    AtralumeEmptyState,
    AtralumeCopyButton,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      @if (!tool(); as notFound) {
        <atr-empty-state
          title="Herramienta no encontrada"
          description="La herramienta solicitada no existe o todavía no está disponible en el catálogo."
        >
          <a routerLink="/" atrButton appearance="filled" atrEmptyStatePrimary>
            Volver al catálogo
          </a>
        </atr-empty-state>
      } @else {
        @let currentTool = tool()!;
        <div class="fx-ws-header">
          <div class="fx-stack" style="gap: 0.45rem;">
            <a routerLink="/" class="fx-back-link">
              <atr-icon name="fx-arrow-left" />
              <span>Todas las herramientas</span>
            </a>
            <div class="fx-row">
              <h1>{{ currentTool.name }}</h1>
              <atr-badge tone="primary" appearance="soft" size="small">
                {{ engineName() }}
              </atr-badge>
              <atr-badge
                [tone]="currentTool.fidelity === 'lossless' ? 'success' : currentTool.fidelity === 'structural' ? 'warning' : 'info'"
                appearance="soft"
                size="small"
              >
                {{ fidelityLabel(currentTool.fidelity) }}
              </atr-badge>
              @if (currentTool.offlineCapable) {
                <atr-badge tone="neutral" appearance="outlined" size="small">
                  Offline
                </atr-badge>
              }
            </div>
            <p class="fx-ws-desc">{{ currentTool.description }}</p>
          </div>
        </div>

        @if (missingCapabilities().length > 0) {
          <div class="fx-alert fx-alert--danger" role="alert">
            Tu navegador no soporta las capacidades necesarias para esta herramienta: {{ missingCapabilities().join(', ') }}.
          </div>
        }

        @if (currentTool.qualityLossWarning) {
          <div class="fx-alert fx-alert--warning" role="note">
            <span>{{ currentTool.qualityLossWarning }}</span>
          </div>
        }

        <div class="fx-ws-grid">
          <section class="fx-card fx-stack">
            <div class="fx-section-head">
              <h2>1. Archivos de entrada</h2>
              <span class="fx-mono fx-muted">
                {{ selectedFiles().length }} / {{ currentTool.maxFiles }} · {{ formatSize(inputBytes()) }}
              </span>
            </div>

            <atr-file-upload
              [label]="'Seleccionar archivos para ' + currentTool.name"
              [multiple]="currentTool.maxFiles > 1"
              [maxCount]="currentTool.maxFiles"
              [accept]="currentTool.acceptAttribute"
              [dropZone]="true"
              [imagePreviews]="true"
              [ngModel]="selectedFiles()"
              (ngModelChange)="onFilesChanged($event)"
            />

            @if (currentTool.limitations.length > 0) {
              <div class="fx-limitations">
                <strong>Limitaciones conocidas</strong>
                <ul>
                  @for (lim of currentTool.limitations; track lim) {
                    <li>{{ lim }}</li>
                  }
                </ul>
              </div>
            }
          </section>

          <section class="fx-card fx-stack">
            <div class="fx-section-head">
              <h2>2. Configuración y ejecución</h2>
            </div>

            @if (currentTool.parameters.length === 0) {
              <p class="fx-muted">Esta herramienta no requiere parámetros adicionales. Añade tus archivos y pulsa procesar.</p>
            } @else {
              <div class="fx-stack" style="gap: 0.8rem;">
                @for (param of currentTool.parameters; track param.key) {
                  <div class="fx-field">
                    @if (param.type === 'boolean') {
                      <label class="fx-checkbox-row">
                        <input
                          type="checkbox"
                          [checked]="!!paramValues()[param.key]"
                          (change)="updateParam(param.key, $any($event.target).checked)"
                        />
                        <span>{{ param.label }}</span>
                      </label>
                    } @else {
                      <label [attr.for]="'param-' + param.key">
                        {{ param.label }}
                        @if (param.type === 'range') {
                          <strong class="fx-mono"> · {{ paramValues()[param.key] }}{{ param.unit ?? '' }}</strong>
                        }
                      </label>

                      @if (param.type === 'range') {
                        <input
                          [id]="'param-' + param.key"
                          type="range"
                          [min]="param.min ?? 0"
                          [max]="param.max ?? 100"
                          [step]="param.step ?? 1"
                          [ngModel]="paramValues()[param.key]"
                          (ngModelChange)="updateParam(param.key, +$event)"
                        />
                      } @else if (param.type === 'number') {
                        <input
                          [id]="'param-' + param.key"
                          type="number"
                          [min]="param.min ?? 0"
                          [max]="param.max ?? 99999"
                          [step]="param.step ?? 1"
                          [ngModel]="paramValues()[param.key]"
                          (ngModelChange)="updateParam(param.key, +$event)"
                        />
                      } @else if (param.type === 'select') {
                        <select
                          [id]="'param-' + param.key"
                          [ngModel]="paramValues()[param.key]"
                          (ngModelChange)="updateParam(param.key, $event)"
                        >
                          @for (opt of param.options ?? []; track opt.value) {
                            <option [value]="opt.value">{{ opt.label }}</option>
                          }
                        </select>
                      } @else {
                        <input
                          [id]="'param-' + param.key"
                          type="text"
                          [placeholder]="param.placeholder ?? ''"
                          [ngModel]="paramValues()[param.key]"
                          (ngModelChange)="updateParam(param.key, $event)"
                        />
                      }
                    }
                  </div>
                }
              </div>
            }

            <div class="fx-row" style="padding-top: 0.4rem;">
              <button
                type="button"
                atrButton
                appearance="filled"
                [disabled]="!canProcess()"
                [loading]="isRunning()"
                (click)="process()"
              >
                <atr-icon name="fx-play" />
                <span>Procesar localmente</span>
              </button>

              @if (isRunning()) {
                <button type="button" atrButton appearance="outlined" (click)="orchestrator.cancelActive()">
                  Cancelar
                </button>
              }

              @if (selectedFiles().length > 0 || taskState()) {
                <button type="button" atrButton appearance="text" (click)="resetAll()">
                  <atr-icon name="fx-trash" />
                  <span>Limpiar</span>
                </button>
              }
            </div>

            @if (taskState(); as state) {
              @if (state.status === 'running') {
                <div class="fx-progress-box">
                  <div class="fx-row" style="justify-content: space-between;">
                    <span>{{ state.progress.stage }}</span>
                    @if (state.progress.mode === 'determinate' && state.progress.percent !== undefined) {
                      <span class="fx-mono">{{ state.progress.percent }}%</span>
                    }
                  </div>
                  <atr-progress-bar
                    [value]="state.progress.mode === 'determinate' ? (state.progress.percent ?? 0) : null"
                    [label]="state.progress.stage"
                  />
                </div>
              }

              @if (state.status === 'error' || state.status === 'cancelled') {
                <div class="fx-alert fx-alert--danger" role="alert">
                  {{ state.errorMessage }}
                </div>
              }
            }
          </section>
        </div>

        @if (taskState(); as state) {
          @if (state.status === 'completed') {
            <section class="fx-card fx-stack">
              <div class="fx-section-head">
                <div class="fx-row">
                  <h2>3. Resultados</h2>
                  <atr-badge tone="success" appearance="soft" size="small">
                    Completado en {{ state.durationMs }} ms
                  </atr-badge>
                  @if (state.inputTotalBytes > 0 && state.outputTotalBytes > 0) {
                    <atr-badge tone="info" appearance="soft" size="small">
                      {{ formatSize(state.inputTotalBytes) }} → {{ formatSize(state.outputTotalBytes) }}
                    </atr-badge>
                  }
                </div>

                @if (state.outputs.length > 1) {
                  <button
                    type="button"
                    atrButton
                    appearance="filled"
                    size="small"
                    (click)="orchestrator.downloadAllAsZip(state.outputs)"
                  >
                    <atr-icon name="fx-download" />
                    <span>Descargar todo (ZIP)</span>
                  </button>
                }
              </div>

              @for (warn of state.warnings; track warn) {
                <div class="fx-alert fx-alert--warning">{{ warn }}</div>
              }

              @if (summaryEntries().length > 0) {
                <div class="fx-metrics-row">
                  @for (entry of summaryEntries(); track entry[0]) {
                    <div class="fx-metric">
                      <span>{{ entry[0] }}</span>
                      <strong>{{ entry[1] }}</strong>
                    </div>
                  }
                </div>
              }

              @if (hashReport(); as hashes) {
                <div class="fx-table-wrap">
                  <table class="fx-table">
                    <thead>
                      <tr>
                        <th>Archivo</th>
                        <th>Algoritmo</th>
                        <th>Digest hexadecimal</th>
                        <th>Verificación</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (item of hashes; track item.fileName) {
                        <tr>
                          <td>{{ item.fileName }}</td>
                          <td class="fx-mono">{{ item.algorithm }}</td>
                          <td class="fx-mono fx-hash-cell">
                            <span>{{ item.digestHex }}</span>
                            <button type="button" atrCopyButton [text]="item.digestHex" aria-label="Copiar hash">
                              Copiar
                            </button>
                          </td>
                          <td>
                            @if (item.matchesExpected === true) {
                              <atr-badge tone="success" appearance="soft" size="small">Coincide</atr-badge>
                            } @else if (item.matchesExpected === false) {
                              <atr-badge tone="error" appearance="soft" size="small">No coincide</atr-badge>
                            } @else {
                              <span class="fx-muted">—</span>
                            }
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }

              @if (inspectionReport(); as inspections) {
                <div class="fx-table-wrap">
                  <table class="fx-table">
                    <thead>
                      <tr>
                        <th>Archivo</th>
                        <th>Tamaño</th>
                        <th>Formato real</th>
                        <th>Firma binaria</th>
                        <th>Cabecera Hex</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (item of inspections; track item.fileName) {
                        <tr>
                          <td>
                            <strong>{{ item.fileName }}</strong>
                            @if (item.extensionMismatch) {
                              <atr-badge tone="warning" appearance="soft" size="small">Extensión distinta</atr-badge>
                            }
                          </td>
                          <td class="fx-mono">{{ item.sizeFormatted }}</td>
                          <td class="fx-mono">{{ item.detectedFormatId.toUpperCase() }} ({{ item.detectedMime }})</td>
                          <td>{{ item.detectedSignature }}</td>
                          <td class="fx-mono">{{ item.headerHex }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }

              <div class="fx-outputs-list">
                @for (item of state.outputs; track item.id) {
                  <div class="fx-output-row">
                    @if (isImageOutput(item)) {
                      <img [src]="item.objectUrl" [alt]="item.fileName" class="fx-output-thumb" />
                    }
                    <div class="fx-output-info">
                      <strong>{{ item.fileName }}</strong>
                      <span class="fx-mono fx-muted">
                        {{ item.mimeType }} · {{ formatSize(item.blob.size) }}
                        @if (item.originalSizeBytes) {
                          · {{ sizeDelta(item.originalSizeBytes, item.blob.size) }}
                        }
                      </span>
                    </div>
                    <button
                      type="button"
                      atrButton
                      appearance="outlined"
                      size="small"
                      (click)="orchestrator.downloadOutput(item)"
                    >
                      <atr-icon name="fx-download" />
                      <span>Descargar</span>
                    </button>
                  </div>
                }
              </div>
            </section>
          }
        }
      }
    </div>
  `,
  styles: `
    .fx-back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--fx-text-muted);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
      width: fit-content;

      &:hover {
        color: var(--fx-accent);
      }
    }

    .fx-ws-header h1 {
      margin: 0;
      font-size: clamp(1.3rem, 2.4vw, 1.7rem);
      letter-spacing: -0.02em;
    }

    .fx-ws-desc {
      margin: 0;
      color: var(--fx-text-muted);
      font-size: 0.94rem;
    }

    .fx-ws-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(300px, 0.95fr);
      gap: 1.2rem;
      align-items: start;
    }

    @media (max-width: 920px) {
      .fx-ws-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .fx-section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;

      h2 {
        margin: 0;
        font-size: 1rem;
        font-weight: 700;
      }
    }

    .fx-muted {
      color: var(--fx-text-muted);
      font-size: 0.84rem;
    }

    .fx-limitations {
      padding: 0.75rem 0.9rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      font-size: 0.82rem;
      color: var(--fx-text-muted);

      ul {
        margin: 0.35rem 0 0;
        padding-left: 1.15rem;
      }
    }

    .fx-checkbox-row {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      font-size: 0.88rem !important;
      color: var(--fx-text) !important;
      cursor: pointer;

      input[type='checkbox'] {
        width: 18px;
        height: 18px;
        accent-color: var(--fx-accent);
      }
    }

    .fx-progress-box {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      padding: 0.8rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      font-size: 0.84rem;
    }

    .fx-metrics-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .fx-metric {
      padding: 0.6rem 0.9rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      display: flex;
      flex-direction: column;
      gap: 0.15rem;

      span {
        font-size: 0.74rem;
        color: var(--fx-text-muted);
      }

      strong {
        font-size: 0.96rem;
      }
    }

    .fx-outputs-list {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .fx-output-row {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      padding: 0.7rem 0.85rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      flex-wrap: wrap;
    }

    .fx-output-thumb {
      width: 52px;
      height: 52px;
      object-fit: cover;
      border-radius: 8px;
      border: 1px solid var(--fx-border);
      background: var(--fx-bg);
    }

    .fx-output-info {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      flex: 1;
      min-width: 180px;
      word-break: break-word;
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
        vertical-align: middle;
      }

      th {
        color: var(--fx-text-muted);
        font-weight: 600;
        background: var(--fx-bg-subtle);
      }
    }

    .fx-hash-cell {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      max-width: 420px;

      span {
        overflow-wrap: anywhere;
      }
    }
  `,
})
export class ToolWorkspaceComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly toolRegistry = inject(ToolRegistryService);
  private readonly engineRegistry = inject(EngineRegistryService);
  private readonly capabilities = inject(BrowserCapabilitiesService);
  private readonly handoff = inject(WorkspaceHandoffService);
  readonly orchestrator = inject(ProcessingOrchestratorService);

  readonly tool = signal<ToolDefinition | undefined>(undefined);
  readonly selectedFiles = signal<readonly File[]>([]);
  readonly paramValues = signal<Record<string, unknown>>({});

  readonly taskState = this.orchestrator.task;
  readonly isRunning = computed(() => this.taskState()?.status === 'running');
  readonly inputBytes = computed(() => this.selectedFiles().reduce((s, f) => s + f.size, 0));

  readonly engineName = computed(() => {
    const t = this.tool();
    return t ? this.engineRegistry.getDescriptor(t.engineId).name : '';
  });

  readonly missingCapabilities = computed(() => {
    const t = this.tool();
    return t ? this.capabilities.getMissingCapabilities(t.requiredCapabilities) : [];
  });

  readonly canProcess = computed(() => {
    const t = this.tool();
    if (!t || this.isRunning()) return false;
    if (this.missingCapabilities().length > 0) return false;
    return this.selectedFiles().length >= t.minFiles && this.selectedFiles().length <= t.maxFiles;
  });

  readonly summaryEntries = computed(() => {
    const summary = this.taskState()?.summary;
    return summary ? Object.entries(summary) : [];
  });

  readonly hashReport = computed<readonly FileHashEntry[] | null>(() => {
    const report = this.taskState()?.report as { kind?: string; entries?: FileHashEntry[] } | null;
    return report?.kind === 'hashes' && Array.isArray(report.entries) ? report.entries : null;
  });

  readonly inspectionReport = computed<readonly FileInspectionEntry[] | null>(() => {
    const report = this.taskState()?.report as { kind?: string; entries?: FileInspectionEntry[] } | null;
    return report?.kind === 'inspection' && Array.isArray(report.entries) ? report.entries : null;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    const found = this.toolRegistry.getTool(id);
    this.tool.set(found);
    this.orchestrator.clearTask();

    if (found) {
      const defaults: Record<string, unknown> = {};
      for (const p of found.parameters) {
        defaults[p.key] = p.defaultValue;
      }
      this.paramValues.set(defaults);

      const handedOff = this.handoff.consumePendingFiles();
      if (handedOff.length > 0) {
        this.selectedFiles.set(handedOff.slice(0, found.maxFiles));
      }
    }
  }

  ngOnDestroy(): void {
    this.orchestrator.clearTask();
  }

  onFilesChanged(files: readonly File[] | null): void {
    this.selectedFiles.set(files ?? []);
  }

  updateParam(key: string, value: unknown): void {
    this.paramValues.update((prev) => ({ ...prev, [key]: value }));
  }

  async process(): Promise<void> {
    const t = this.tool();
    if (!t) return;
    await this.orchestrator.run(t, this.selectedFiles(), this.paramValues());
  }

  resetAll(): void {
    this.selectedFiles.set([]);
    this.orchestrator.clearTask();
  }

  isImageOutput(item: ProcessingOutputItem): boolean {
    return item.mimeType.startsWith('image/') && Boolean(item.objectUrl);
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  sizeDelta(originalBytes: number, outputBytes: number): string {
    if (originalBytes <= 0) return '';
    const diffPct = Math.round(((outputBytes - originalBytes) / originalBytes) * 100);
    return diffPct <= 0 ? `${diffPct}%` : `+${diffPct}%`;
  }

  fidelityLabel(fidelity: ToolDefinition['fidelity']): string {
    if (fidelity === 'lossless') return 'Sin pérdida';
    if (fidelity === 'structural') return 'Conversión estructural';
    return 'Con compresión / pérdida';
  }
}
