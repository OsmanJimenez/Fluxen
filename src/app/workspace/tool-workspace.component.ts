import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeEmptyState } from '@osmanjimenez/atralume/empty-state';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeProgressBar } from '@osmanjimenez/atralume/progress';
import { BrowserCapabilitiesService } from '../core/capabilities/browser-capabilities.service';
import { PdfPageInstruction } from '../core/preview/preview.model';
import { ProcessingOutputItem } from '../core/models/task.model';
import { ToolDefinition } from '../core/models/tool.model';
import { ProcessingOrchestratorService } from '../core/processing/processing-orchestrator.service';
import { EngineRegistryService } from '../core/registries/engine-registry.service';
import {
  RecommendationEngineService,
  RecommendationIntent,
  RecommendedToolItem,
  inferToolIntent,
  intentLabel,
} from '../core/registries/recommendation-engine.service';
import { ToolRegistryService } from '../core/registries/tool-registry.service';
import { formatBytes, inspectFileMagic } from '../core/utilities/file-magic';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import {
  PdfHtmlExtractionReport,
  PdfTextExtractionReport,
  PdfWordCountReport,
} from '../engines/pdf/pdfjs-extractors';
import { FileInspectionEntry } from '../engines/utilities/file-inspector.engine';
import { FileHashEntry } from '../engines/utilities/web-crypto.engine';
import { FilePickerComponent } from '../shared/components/file-picker.component';
import { ArchiveExplorerPreviewComponent } from './previews/archive-explorer-preview.component';
import { DataPreviewComponent } from './previews/data-preview.component';
import { ImageStudioPreviewComponent } from './previews/image-studio-preview.component';
import { MediaPreviewComponent } from './previews/media-preview.component';
import { PdfOrganizerMode, PdfOrganizerPreviewComponent } from './previews/pdf-organizer-preview.component';
import { AudioSynthRecorderWorkspaceComponent } from './archetypes/audio-synth-recorder-workspace.component';
import { BusinessDocWorkspaceComponent } from './archetypes/business-doc-workspace.component';
import { CalculatorWorkspaceComponent } from './archetypes/calculator-workspace.component';
import { GeneratorWorkspaceComponent } from './archetypes/generator-workspace.component';
import { PdfSessionWorkspaceComponent } from './archetypes/pdf-session-workspace.component';
import { TextTransformWorkspaceComponent } from './archetypes/text-transform-workspace.component';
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
    AtralumeProgressBar,
    AtralumeEmptyState,
    AtralumeCopyButton,
    FilePickerComponent,
    PdfOrganizerPreviewComponent,
    ImageStudioPreviewComponent,
    MediaPreviewComponent,
    DataPreviewComponent,
    ArchiveExplorerPreviewComponent,
    TextTransformWorkspaceComponent,
    CalculatorWorkspaceComponent,
    GeneratorWorkspaceComponent,
    BusinessDocWorkspaceComponent,
    AudioSynthRecorderWorkspaceComponent,
    PdfSessionWorkspaceComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      @if (!tool()) {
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
          <div class="fx-stack" style="gap: 0.4rem;">
            <a routerLink="/" class="fx-back-link">
              <atr-icon name="fx-arrow-left" />
              <span>Todas las herramientas</span>
            </a>
            <div class="fx-row">
              <h1>{{ activeTitle() }}</h1>
              <atr-badge
                [tone]="currentTool.fidelity === 'lossless' ? 'success' : currentTool.fidelity === 'structural' ? 'warning' : 'info'"
                appearance="soft"
                size="small"
              >
                {{ fidelityLabel(currentTool.fidelity) }}
              </atr-badge>
              @if (handoffSourceName()) {
                <atr-badge tone="primary" appearance="soft" size="small">
                  Continuando desde {{ handoffSourceName() }}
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

        @if (currentTool.availability === 'blocked') {
          <div class="fx-alert fx-alert--warning" role="alert">
            <strong>Limitación técnica documentada:</strong> {{ currentTool.limitations[0] }}
          </div>
        }

        @if (paramsDirty() && taskState()?.status === 'completed') {
          <div class="fx-alert fx-alert--info" role="status">
            Has modificado los parámetros después del último procesamiento. Vuelve a procesar para actualizar el resultado antes de descargar.
          </div>
        }

        @if (currentTool.archetype === 'pdf-session') {
          <fx-pdf-session-workspace [tool]="currentTool" />
        } @else if (currentTool.archetype === 'text-transform' || currentTool.archetype === 'playground' || currentTool.archetype === 'http-client') {
          <fx-text-transform-workspace [tool]="currentTool" />
        } @else if (currentTool.archetype === 'calculator') {
          <fx-calculator-workspace [tool]="currentTool" />
        } @else if (currentTool.archetype === 'generator') {
          <fx-generator-workspace [tool]="currentTool" />
        } @else if (currentTool.archetype === 'business-doc') {
          <fx-business-doc-workspace [tool]="currentTool" />
        } @else if (currentTool.archetype === 'audio-synth' || currentTool.archetype === 'recorder') {
          <fx-audio-synth-recorder-workspace [tool]="currentTool" />
        } @else {
        <div class="fx-ws-grid" [class.fx-ws-grid--wide]="hasVisualPreview()">
          <section class="fx-card fx-stack">
            <div class="fx-section-head">
              <h2>1. Archivos y previsualización</h2>
              <span class="fx-mono fx-muted">
                {{ selectedFiles().length }} / {{ currentTool.maxFiles }} · {{ formatSize(inputBytes()) }}
              </span>
            </div>

            <fx-file-picker
              [files]="selectedFiles()"
              [accept]="currentTool.acceptAttribute"
              [multiple]="currentTool.maxFiles > 1"
              [maxCount]="currentTool.maxFiles"
              [compact]="hasVisualPreview()"
              [showList]="!hasDedicatedFileList()"
              (filesChange)="onFilesChanged($event)"
            />

            @if (selectedFiles().length > 0) {
              @if (pdfMode(); as pm) {
                <fx-pdf-organizer-preview
                  [files]="selectedFiles()"
                  [mode]="pm"
                  (pagePlanChange)="pdfPagePlan.set($event)"
                  (selectedPagesChange)="pdfSelectedPages.set($event)"
                />
              } @else if (isImageStudio()) {
                <fx-image-studio-preview
                  [files]="selectedFiles()"
                  [outputs]="taskState()?.outputs ?? []"
                  [allowReorder]="currentTool.id === 'images-to-pdf'"
                  (filesReordered)="onFilesChanged($event)"
                />
              } @else if (mediaPreviewType(); as mt) {
                <fx-media-preview
                  [files]="selectedFiles()"
                  [outputs]="taskState()?.outputs ?? []"
                  [mediaType]="mt"
                />
              } @else if (dataPreviewKind(); as dk) {
                <fx-data-preview
                  [files]="selectedFiles()"
                  [dataKind]="dk"
                  (selectedSheetChange)="selectedSheetName.set($event)"
                />
              } @else if (currentTool.id === 'zip-extract') {
                <fx-archive-explorer-preview
                  [files]="selectedFiles()"
                  (selectedPathsChange)="selectedZipPaths.set($event)"
                />
              }
            }

            @if (currentTool.limitations.length > 0) {
              <div class="fx-limitations">
                <strong>Notas y limitaciones</strong>
                <ul>
                  @for (lim of currentTool.limitations; track lim) {
                    <li>{{ lim }}</li>
                  }
                </ul>
              </div>
            }
          </section>

          <aside class="fx-card fx-stack fx-config-panel">
            <div class="fx-section-head">
              <h2>2. Configuración</h2>
              <span class="fx-muted">{{ engineName() }}</span>
            </div>

            @if (currentTool.parameters.length === 0) {
              <p class="fx-muted">
                No se requieren parámetros adicionales. Selecciona tus archivos y pulsa procesar.
              </p>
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
          </aside>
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

              @if (generatedPdfFiles().length > 0) {
                <fx-pdf-organizer-preview
                  [files]="generatedPdfFiles()"
                  mode="readonly"
                  title="Vista previa del PDF generado"
                />
              }

              @if (recommendedTools().length > 0 || continuationTools().length > 0) {
                <div class="fx-continue-box">
                  <div class="fx-continue-head">
                    <div>
                      <strong>Siguientes pasos recomendados</strong>
                      <span class="fx-muted"> · Seleccionados según el formato y operación recién ejecutada.</span>
                    </div>
                    @if (continuationTools().length > recommendedTools().length) {
                      <button
                        type="button"
                        atrButton
                        appearance="outlined"
                        size="small"
                        (click)="explorerOpen.set(!explorerOpen())"
                      >
                        {{ explorerOpen() ? 'Cerrar explorador' : 'Continuar con otra herramienta (' + continuationTools().length + ')' }}
                      </button>
                    }
                  </div>

                  @if (recommendedTools().length > 0) {
                    <div class="fx-rec-grid">
                      @for (rec of recommendedTools(); track rec.tool.id) {
                        <button
                          type="button"
                          class="fx-rec-card"
                          (click)="continueWithTool(rec.tool, state.outputs)"
                        >
                          <div class="fx-row" style="justify-content: space-between; width: 100%;">
                            <span class="fx-row" style="gap: 0.4rem;">
                              <atr-icon [name]="rec.tool.icon" />
                              <strong>{{ rec.tool.name }}</strong>
                            </span>
                            <atr-badge tone="neutral" appearance="outlined" size="small">
                              {{ getIntentLabel(rec.intent) }}
                            </atr-badge>
                          </div>
                          <span class="fx-muted">{{ rec.reason }}</span>
                        </button>
                      }
                    </div>
                  }

                  @if (explorerOpen()) {
                    <div class="fx-explorer fx-stack">
                      <div class="fx-row">
                        <input
                          type="search"
                          class="fx-explorer__search"
                          [ngModel]="explorerQuery()"
                          (ngModelChange)="explorerQuery.set($event)"
                          placeholder="Buscar entre {{ continuationTools().length }} herramientas compatibles..."
                          aria-label="Buscar herramienta compatible"
                        />
                        <div class="fx-row">
                          <button type="button" atrButton [appearance]="explorerIntent() === 'all' ? 'filled' : 'outlined'" size="small" (click)="explorerIntent.set('all')">Todas</button>
                          @for (intent of allIntents; track intent) {
                            <button type="button" atrButton [appearance]="explorerIntent() === intent ? 'filled' : 'outlined'" size="small" (click)="explorerIntent.set(intent)">
                              {{ getIntentLabel(intent) }}
                            </button>
                          }
                        </div>
                      </div>
                      <div class="fx-continue-list">
                        @for (nextTool of filteredCompatibleTools(); track nextTool.id) {
                          <button
                            type="button"
                            class="fx-continue-chip"
                            (click)="continueWithTool(nextTool, state.outputs)"
                          >
                            <atr-icon [name]="nextTool.icon" />
                            <span>{{ nextTool.name }}</span>
                          </button>
                        }
                      </div>
                    </div>
                  }
                </div>
              }

              @if (pdfWordCountReport(); as wc) {
                <div class="fx-stack">
                  <div class="fx-row" style="justify-content: space-between;">
                    <strong>Análisis de palabras y caracteres por página</strong>
                    <button type="button" atrCopyButton [text]="wc.totalWords + ' palabras · ' + wc.totalCharacters + ' caracteres (' + wc.totalCharactersNoSpaces + ' sin espacios) · ' + wc.totalPages + ' páginas'">
                      Copiar resumen
                    </button>
                  </div>
                  <div class="fx-table-wrap">
                    <table class="fx-table">
                      <thead>
                        <tr>
                          <th>Página</th>
                          <th>Palabras</th>
                          <th>Caracteres</th>
                          <th>Sin espacios</th>
                          <th>Líneas</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (pg of wc.pages; track pg.page) {
                          <tr>
                            <td class="fx-mono">{{ pg.page }}</td>
                            <td class="fx-mono">{{ pg.words }}</td>
                            <td class="fx-mono">{{ pg.characters }}</td>
                            <td class="fx-mono">{{ pg.charactersNoSpaces }}</td>
                            <td class="fx-mono">{{ pg.lines }}</td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              }

              @if (pdfTextReport(); as pt) {
                <div class="fx-stack">
                  <div class="fx-row" style="justify-content: space-between;">
                    <strong>Texto extraído ({{ pt.totalWords }} palabras)</strong>
                    <button type="button" atrCopyButton [text]="pt.fullText">Copiar texto</button>
                  </div>
                  <textarea class="fx-extract-preview" readonly [value]="pt.fullText" aria-label="Texto extraído del PDF"></textarea>
                </div>
              }

              @if (pdfHtmlReport(); as ph) {
                <div class="fx-stack">
                  <div class="fx-row" style="justify-content: space-between;">
                    <strong>Vista previa HTML estructural ({{ ph.totalBlocks }} bloques)</strong>
                    <button type="button" atrCopyButton [text]="ph.fullHtml">Copiar HTML</button>
                  </div>
                  <div class="fx-html-preview" [innerHTML]="safePdfHtml()"></div>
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
                    <div class="fx-row">
                      @if (state.outputs.length > 1) {
                        <button
                          type="button"
                          atrButton
                          appearance="text"
                          size="small"
                          (click)="continueWithSingleOutput(item)"
                        >
                          Usar en otra herramienta
                        </button>
                      }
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
                  </div>
                }
              </div>
            </section>
          }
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
      grid-template-columns: minmax(0, 1.25fr) minmax(300px, 0.85fr);
      gap: 1.2rem;
      align-items: start;
    }

    .fx-ws-grid--wide {
      grid-template-columns: minmax(0, 1.65fr) minmax(300px, 0.78fr);
    }

    .fx-config-panel {
      position: sticky;
      top: 72px;
    }

    @media (max-width: 960px) {
      .fx-ws-grid,
      .fx-ws-grid--wide {
        grid-template-columns: minmax(0, 1fr);
      }
      .fx-config-panel {
        position: static;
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
      padding: 0.72rem 0.9rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      font-size: 0.81rem;
      color: var(--fx-text-muted);

      ul {
        margin: 0.3rem 0 0;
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
      padding: 0.55rem 0.85rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      display: flex;
      flex-direction: column;
      gap: 0.12rem;

      span {
        font-size: 0.74rem;
        color: var(--fx-text-muted);
      }

      strong {
        font-size: 0.95rem;
      }
    }

    .fx-continue-box {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      padding: 0.85rem 0.95rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-accent-soft);
      border: 1px solid color-mix(in srgb, var(--fx-accent) 28%, transparent);
    }

    .fx-continue-head {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;

      strong {
        font-size: 0.92rem;
      }
    }

    .fx-continue-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .fx-continue-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.42rem 0.75rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-accent);
      background: var(--fx-bg-elevated);
      color: var(--fx-accent);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: background var(--fx-motion-fast) var(--fx-ease), color var(--fx-motion-fast) var(--fx-ease);

      &:hover {
        background: var(--fx-accent);
        color: var(--fx-accent-contrast);
      }
    }

    .fx-outputs-list {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .fx-output-row {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      padding: 0.68rem 0.85rem;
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
      gap: 0.12rem;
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

    .fx-rec-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.6rem;
    }

    .fx-rec-card {
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      padding: 0.7rem 0.85rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-elevated);
      color: var(--fx-text);
      cursor: pointer;
      font: inherit;
      font-size: 0.85rem;
      transition: border-color 140ms ease, background 140ms ease;

      &:hover {
        border-color: var(--fx-accent);
        background: var(--fx-accent-soft);
      }
    }

    .fx-explorer {
      margin-top: 0.65rem;
      padding-top: 0.65rem;
      border-top: 1px dashed var(--fx-border);
    }

    .fx-explorer__search {
      flex: 1 1 240px;
      padding: 0.45rem 0.7rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-elevated);
      color: var(--fx-text);
      font-size: 0.84rem;
    }

    .fx-extract-preview {
      width: 100%;
      min-height: 220px;
      padding: 0.75rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-family: var(--fx-font-mono);
      font-size: 0.84rem;
      resize: vertical;
    }

    .fx-html-preview {
      max-height: 360px;
      overflow: auto;
      padding: 0.9rem 1.1rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      line-height: 1.55;
    }
  `,
})
export class ToolWorkspaceComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly toolRegistry = inject(ToolRegistryService);
  private readonly recommendations = inject(RecommendationEngineService);
  private readonly engineRegistry = inject(EngineRegistryService);
  private readonly capabilities = inject(BrowserCapabilitiesService);
  private readonly handoff = inject(WorkspaceHandoffService);
  readonly orchestrator = inject(ProcessingOrchestratorService);

  private routeSub: Subscription | null = null;

  readonly toolIdOverride = input<string | null>(null);
  readonly tool = signal<ToolDefinition | undefined>(undefined);
  readonly shortcutLabel = signal<string | null>(null);
  readonly handoffSourceName = signal<string | null>(null);
  readonly selectedFiles = signal<readonly File[]>([]);
  readonly paramValues = signal<Record<string, unknown>>({});

  // Interactive visual preview states
  readonly pdfPagePlan = signal<readonly PdfPageInstruction[]>([]);
  readonly pdfSelectedPages = signal<readonly number[]>([]);
  readonly selectedSheetName = signal<string>('');
  readonly selectedZipPaths = signal<readonly string[]>([]);
  readonly continuationTools = signal<readonly ToolDefinition[]>([]);
  readonly recommendedTools = signal<readonly RecommendedToolItem[]>([]);
  readonly explorerOpen = signal(false);
  readonly explorerQuery = signal('');
  readonly explorerIntent = signal<RecommendationIntent | 'all'>('all');
  readonly paramsDirty = signal(false);
  readonly generatedPdfFiles = signal<readonly File[]>([]);
  readonly allIntents: readonly RecommendationIntent[] = ['edit', 'transform', 'convert', 'optimize', 'organize', 'analyze', 'protect', 'export'];

  readonly filteredCompatibleTools = computed(() => {
    const q = this.explorerQuery().trim().toLowerCase();
    const intent = this.explorerIntent();
    return this.continuationTools().filter((t) => {
      if (intent !== 'all' && inferToolIntent(t) !== intent) return false;
      if (!q) return true;
      return t.name.toLowerCase().includes(q) || t.keywords.some((k) => k.toLowerCase().includes(q));
    });
  });

  getIntentLabel(intent: RecommendationIntent): string {
    return intentLabel(intent);
  }

  readonly taskState = this.orchestrator.task;
  readonly isRunning = computed(() => this.taskState()?.status === 'running');
  readonly inputBytes = computed(() => this.selectedFiles().reduce((s, f) => s + f.size, 0));

  readonly activeTitle = computed(() => {
    const shortcut = this.shortcutLabel();
    const t = this.tool();
    if (!t) return '';
    return shortcut ? `${t.name} (${shortcut})` : t.name;
  });

  readonly engineName = computed(() => {
    const t = this.tool();
    return t ? this.engineRegistry.getDescriptor(t.engineId).name : '';
  });

  readonly missingCapabilities = computed(() => {
    const t = this.tool();
    return t ? this.capabilities.getMissingCapabilities(t.requiredCapabilities) : [];
  });

  readonly pdfMode = computed<PdfOrganizerMode | null>(() => {
    const id = this.tool()?.id;
    if (id === 'pdf-merge') return 'merge';
    if (id === 'pdf-split') return 'split';
    if (id === 'pdf-rotate') return 'rotate';
    if (
      id === 'pdf-to-images' ||
      id === 'pdf-to-png' ||
      id === 'pdf-to-jpg' ||
      id === 'pdf-to-webp' ||
      id === 'pdf-to-text' ||
      id === 'pdf-to-html' ||
      id === 'pdf-word-counter'
    ) {
      return 'select';
    }
    return null;
  });

  readonly isImageStudio = computed(() => {
    const id = this.tool()?.id;
    return id === 'image-convert' || id === 'image-compress' || id === 'image-resize' || id === 'images-to-pdf';
  });

  readonly mediaPreviewType = computed<'video' | 'audio' | null>(() => {
    const id = this.tool()?.id;
    if (id === 'video-convert' || id === 'video-compress' || id === 'video-extract-audio') return 'video';
    if (id === 'audio-convert') return 'audio';
    return null;
  });

  readonly dataPreviewKind = computed<'csv' | 'json' | 'xlsx' | null>(() => {
    const id = this.tool()?.id;
    if (id === 'csv-to-json') return 'csv';
    if (id === 'json-to-csv') return 'json';
    if (id === 'xlsx-to-csv') return 'xlsx';
    return null;
  });

  readonly hasVisualPreview = computed(
    () =>
      Boolean(this.pdfMode()) ||
      this.isImageStudio() ||
      Boolean(this.mediaPreviewType()) ||
      Boolean(this.dataPreviewKind()) ||
      this.tool()?.id === 'zip-extract'
  );

  readonly hasDedicatedFileList = computed(
    () => Boolean(this.pdfMode()) || this.isImageStudio()
  );

  readonly canProcess = computed(() => {
    const t = this.tool();
    if (!t || this.isRunning() || t.availability === 'blocked') return false;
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

  readonly pdfWordCountReport = computed<PdfWordCountReport | null>(() => {
    const r = this.taskState()?.report as PdfWordCountReport | null;
    return r?.kind === 'pdf-word-count' ? r : null;
  });

  readonly pdfTextReport = computed<PdfTextExtractionReport | null>(() => {
    const r = this.taskState()?.report as PdfTextExtractionReport | null;
    return r?.kind === 'pdf-text' ? r : null;
  });

  readonly pdfHtmlReport = computed<PdfHtmlExtractionReport | null>(() => {
    const r = this.taskState()?.report as PdfHtmlExtractionReport | null;
    return r?.kind === 'pdf-html' ? r : null;
  });

  readonly safePdfHtml = computed<SafeHtml | null>(() => {
    const r = this.pdfHtmlReport();
    return r ? this.sanitizer.bypassSecurityTrustHtml(r.bodyHtml) : null;
  });

  ngOnInit(): void {
    const override = this.toolIdOverride();
    if (override) {
      this.initializeForTool(override);
      return;
    }
    this.routeSub = this.route.paramMap.subscribe((params) => {
      const id = params.get('id') ?? '';
      this.initializeForTool(id);
    });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
    this.orchestrator.clearTask();
  }

  onFilesChanged(files: readonly File[]): void {
    this.selectedFiles.set(files);
    this.continuationTools.set([]);
    this.generatedPdfFiles.set([]);
  }

  updateParam(key: string, value: unknown): void {
    this.paramValues.update((prev) => ({ ...prev, [key]: value }));
    if (this.taskState()?.status === 'completed') {
      this.paramsDirty.set(true);
    }
  }

  async process(): Promise<void> {
    const t = this.tool();
    if (!t) return;
    this.paramsDirty.set(false);

    const mergedParams: Record<string, unknown> = { ...this.paramValues() };
    if (this.pdfMode() === 'merge' || this.pdfMode() === 'rotate') {
      if (this.pdfPagePlan().length > 0) {
        mergedParams['pagePlan'] = this.pdfPagePlan();
      }
    }
    if ((this.pdfMode() === 'split' || this.pdfMode() === 'select') && this.pdfSelectedPages().length > 0) {
      mergedParams['selectedPages'] = this.pdfSelectedPages();
    }
    if (t.id === 'xlsx-to-csv' && this.selectedSheetName()) {
      mergedParams['selectedSheetName'] = this.selectedSheetName();
    }
    if (t.id === 'zip-extract' && this.selectedZipPaths().length > 0) {
      mergedParams['selectedPaths'] = this.selectedZipPaths();
    }

    const resultState = await this.orchestrator.run(t, this.selectedFiles(), mergedParams);
    if (resultState.status === 'completed') {
      await this.preparePostProcessing(t, resultState.outputs);
    }
  }

  continueWithTool(nextTool: ToolDefinition, outputs: readonly ProcessingOutputItem[]): void {
    const current = this.tool();
    this.handoff.setFromOutputs(outputs, current?.id ?? '', current?.name ?? 'Fluxen');
    void this.router.navigate(['/tool', nextTool.id]);
  }

  async continueWithSingleOutput(item: ProcessingOutputItem): Promise<void> {
    const file = new File([item.blob], item.fileName, { type: item.mimeType || item.blob.type });
    const info = await inspectFileMagic(file);
    const matches = this.toolRegistry.findCompatibleToolsForFormats([info.detectedFormatId], this.tool()?.id);
    const target = matches[0];
    if (!target) return;
    this.handoff.setPendingFiles([file], this.tool()?.id, this.tool()?.name);
    void this.router.navigate(['/tool', target.id]);
  }

  resetAll(): void {
    this.selectedFiles.set([]);
    this.pdfPagePlan.set([]);
    this.pdfSelectedPages.set([]);
    this.selectedSheetName.set('');
    this.selectedZipPaths.set([]);
    this.continuationTools.set([]);
    this.generatedPdfFiles.set([]);
    this.handoffSourceName.set(null);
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
    if (fidelity === 'lossless') return 'Sin pérdida adicional';
    if (fidelity === 'structural') return 'Reconstrucción estructural';
    return 'Con pérdida';
  }

  private initializeForTool(routeId: string): void {
    const shortcut = this.toolRegistry.getShortcut(routeId);
    const found = this.toolRegistry.getTool(routeId);

    this.tool.set(found);
    this.shortcutLabel.set(shortcut?.label ?? null);
    this.orchestrator.clearTask();
    this.selectedFiles.set([]);
    this.pdfPagePlan.set([]);
    this.pdfSelectedPages.set([]);
    this.selectedSheetName.set('');
    this.selectedZipPaths.set([]);
    this.continuationTools.set([]);
    this.generatedPdfFiles.set([]);
    this.handoffSourceName.set(null);

    if (!found) return;

    const defaults: Record<string, unknown> = {};
    for (const p of found.parameters) {
      defaults[p.key] = p.defaultValue;
    }
    if (shortcut?.presetParams) {
      Object.assign(defaults, shortcut.presetParams);
    }

    const transfer = this.handoff.consumeTransfer();
    if (transfer) {
      if (transfer.presetParams) {
        Object.assign(defaults, transfer.presetParams);
      }
      if (transfer.files.length > 0) {
        this.selectedFiles.set(transfer.files.slice(0, found.maxFiles));
        this.handoffSourceName.set(transfer.sourceToolName ?? null);
      }
    }

    this.paramValues.set(defaults);
  }

  private async preparePostProcessing(
    currentTool: ToolDefinition,
    outputs: readonly ProcessingOutputItem[]
  ): Promise<void> {
    const pdfs = outputs
      .filter((o) => o.mimeType === 'application/pdf')
      .slice(0, 2)
      .map((o) => new File([o.blob], o.fileName, { type: 'application/pdf' }));
    this.generatedPdfFiles.set(pdfs);

    if (outputs.length === 0) {
      this.continuationTools.set([]);
      return;
    }

    const detectedFormats: string[] = [];
    for (const out of outputs.slice(0, 10)) {
      const f = new File([out.blob], out.fileName, { type: out.mimeType || out.blob.type });
      const info = await inspectFileMagic(f);
      detectedFormats.push(info.detectedFormatId);
    }

    const nextTools = this.recommendations.getCompatibleTools(detectedFormats, currentTool.id);
    this.continuationTools.set(nextTools);
    this.recommendedTools.set(
      this.recommendations.getRecommendedTools({
        sourceToolId: currentTool.id,
        outputFormats: detectedFormats,
        fileCount: outputs.length,
        maxRecommendations: 4,
      })
    );
    this.explorerOpen.set(false);
    this.explorerQuery.set('');
    this.explorerIntent.set('all');
  }
}
