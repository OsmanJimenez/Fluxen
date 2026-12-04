import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeEmptyState } from '@osmanjimenez/atralume/empty-state';
import { AtralumeFileUpload } from '@osmanjimenez/atralume/file-upload';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeIconButton } from '@osmanjimenez/atralume/icon-button';
import { AtralumeTooltip } from '@osmanjimenez/atralume/tooltip';
import { DetectedFileInfo, FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';
import { FLUXEN_CATEGORIES, ToolRegistryService } from '../../core/registries/tool-registry.service';
import { PreferencesService } from '../../core/storage/preferences.service';
import { formatBytes, inspectFileMagic } from '../../core/utilities/file-magic';
import { WorkspaceHandoffService } from '../../workspace/workspace-handoff.service';

@Component({
  selector: 'fx-home',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    AtralumeButton,
    AtralumeIconButton,
    AtralumeIcon,
    AtralumeBadge,
    AtralumeTooltip,
    AtralumeEmptyState,
    AtralumeFileUpload,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <section class="fx-hero fx-card">
        <div class="fx-hero__copy">
          <div class="fx-row">
            <atr-badge tone="primary" appearance="soft" size="small">
              Suite universal · 100 % navegador
            </atr-badge>
            <atr-badge tone="neutral" appearance="outlined" size="small">
              {{ registry.getAvailableTools().length }} herramientas verificadas
            </atr-badge>
          </div>
          <h1>Procesa cualquier archivo localmente, sin subir nada.</h1>
          <p>
            Convierte, comprime, inspecciona y transforma documentos PDF, Office, imágenes, video, audio,
            archivos ZIP y datos directamente en tu dispositivo.
          </p>
        </div>

        <div class="fx-hero__drop">
          <div class="fx-drop-header">
            <strong>Flujo orientado a archivos</strong>
            <span>Arrastra o selecciona archivos para detectar su formato real y ver las operaciones compatibles.</span>
          </div>
          <atr-file-upload
            label="Seleccionar o arrastrar archivos"
            [multiple]="true"
            [dropZone]="true"
            [imagePreviews]="true"
            [ngModel]="droppedFiles()"
            (ngModelChange)="onQuickFilesSelected($event)"
          />

          @if (detectedFiles().length > 0) {
            <div class="fx-detected-panel">
              <div class="fx-detected-header">
                <div class="fx-row">
                  <strong>{{ detectedFiles().length }} archivo(s) detectado(s)</strong>
                  @for (info of detectedFiles(); track info.file.name + info.sizeBytes) {
                    <atr-badge [tone]="info.extensionMismatch ? 'warning' : 'info'" appearance="soft" size="small">
                      {{ info.file.name }} · {{ info.detectedFormatId.toUpperCase() }} ({{ formatSize(info.sizeBytes) }})
                    </atr-badge>
                  }
                </div>
                <button type="button" atrButton appearance="text" size="small" (click)="clearQuickFiles()">
                  Limpiar
                </button>
              </div>

              @if (hasMismatch()) {
                <div class="fx-alert fx-alert--warning" role="status">
                  Se detectó al menos un archivo cuya extensión no coincide con su firma binaria real. Fluxen usa el formato real detectado.
                </div>
              }

              <div class="fx-compatible-list">
                @for (tool of compatibleTools(); track tool.id) {
                  <button
                    type="button"
                    class="fx-compat-chip"
                    (click)="openToolWithFiles(tool)"
                  >
                    <atr-icon [name]="tool.icon" />
                    <span>{{ tool.name }}</span>
                  </button>
                }
              </div>
            </div>
          }
        </div>
      </section>

      @if (favoriteTools().length > 0 || recentTools().length > 0) {
        <section class="fx-quick-bar">
          @if (favoriteTools().length > 0) {
            <div class="fx-quick-group">
              <span class="fx-quick-label">Favoritas</span>
              <div class="fx-row">
                @for (tool of favoriteTools(); track tool.id) {
                  <a [routerLink]="['/tool', tool.id]" atrButton appearance="outlined" size="small">
                    <atr-icon [name]="tool.icon" />
                    {{ tool.name }}
                  </a>
                }
              </div>
            </div>
          }
          @if (recentTools().length > 0) {
            <div class="fx-quick-group">
              <span class="fx-quick-label">Recientes</span>
              <div class="fx-row">
                @for (tool of recentTools(); track tool.id) {
                  <a [routerLink]="['/tool', tool.id]" atrButton appearance="text" size="small">
                    {{ tool.name }}
                  </a>
                }
              </div>
            </div>
          }
        </section>
      }

      <section class="fx-catalog fx-stack">
        <div class="fx-catalog__toolbar">
          <div class="fx-search-wrap">
            <atr-icon name="fx-search" class="fx-search-icon" />
            <label for="fx-tool-search" class="fx-sr-only">Buscar herramienta o formato</label>
            <input
              id="fx-tool-search"
              type="search"
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              placeholder="Buscar herramienta, formato o tarea (ej. Word a PDF, JPG a WebP, SHA-256, ZIP)..."
            />
          </div>

          <div class="fx-categories" role="tablist" aria-label="Categorías de herramientas">
            <button
              type="button"
              role="tab"
              class="fx-cat-pill"
              [class.is-active]="selectedCategory() === 'all'"
              [attr.aria-selected]="selectedCategory() === 'all'"
              (click)="selectedCategory.set('all')"
            >
              Todas ({{ registry.getAvailableTools().length }})
            </button>
            @for (cat of categories; track cat.id) {
              <button
                type="button"
                role="tab"
                class="fx-cat-pill"
                [class.is-active]="selectedCategory() === cat.id"
                [attr.aria-selected]="selectedCategory() === cat.id"
                (click)="selectedCategory.set(cat.id)"
              >
                <atr-icon [name]="cat.icon" />
                <span>{{ cat.label }}</span>
              </button>
            }
          </div>
        </div>

        @if (filteredTools().length === 0) {
          <atr-empty-state
            title="Sin herramientas coincidentes"
            description="No hay herramientas disponibles para esa búsqueda. Prueba con otro formato (PDF, PNG, DOCX, MP4, ZIP, CSV) o limpia los filtros."
          >
            <button
              type="button"
              atrButton
              appearance="outlined"
              atrEmptyStatePrimary
              (click)="resetSearch()"
            >
              Mostrar todas las herramientas
            </button>
          </atr-empty-state>
        } @else {
          <div class="fx-tools-grid">
            @for (tool of filteredTools(); track tool.id) {
              <article class="fx-tool-card">
                <div class="fx-tool-card__head">
                  <span class="fx-tool-card__icon" aria-hidden="true">
                    <atr-icon [name]="tool.icon" />
                  </span>
                  <div class="fx-tool-card__meta">
                    <atr-badge tone="neutral" appearance="soft" size="small">
                      {{ categoryLabel(tool.category) }}
                    </atr-badge>
                    @if (tool.fidelity === 'structural') {
                      <atr-badge tone="warning" appearance="soft" size="small">
                        Estructural
                      </atr-badge>
                    }
                  </div>
                  <button
                    type="button"
                    atrIconButton
                    [atrTooltip]="preferences.isFavorite(tool.id) ? 'Quitar de favoritos' : 'Añadir a favoritos'"
                    [tooltipId]="'fav-' + tool.id"
                    [attr.aria-label]="preferences.isFavorite(tool.id) ? 'Quitar ' + tool.name + ' de favoritos' : 'Añadir ' + tool.name + ' a favoritos'"
                    [class.is-fav]="preferences.isFavorite(tool.id)"
                    (click)="preferences.toggleFavorite(tool.id)"
                  >
                    <atr-icon name="fx-star" />
                  </button>
                </div>

                <h2 class="fx-tool-card__title">
                  <a [routerLink]="['/tool', tool.id]">{{ tool.name }}</a>
                </h2>
                <p class="fx-tool-card__desc">{{ tool.shortDescription }}</p>

                <div class="fx-tool-card__foot">
                  <span class="fx-mono fx-formats">
                    {{ tool.inputFormats.join(', ').toUpperCase() }} → {{ tool.outputFormats.join(', ').toUpperCase() }}
                  </span>
                  <a [routerLink]="['/tool', tool.id]" atrButton appearance="filled" size="small">
                    Abrir
                  </a>
                </div>
              </article>
            }
          </div>
        }
      </section>
    </div>
  `,
  styles: `
    .fx-hero {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      gap: 1.5rem;
      align-items: start;
      padding: 1.4rem;
    }

    @media (max-width: 920px) {
      .fx-hero {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .fx-hero__copy {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;

      h1 {
        margin: 0;
        font-size: clamp(1.45rem, 2.8vw, 2.05rem);
        line-height: 1.18;
        letter-spacing: -0.025em;
      }

      p {
        margin: 0;
        color: var(--fx-text-muted);
        font-size: 0.96rem;
      }
    }

    .fx-hero__drop {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
      padding: 1rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
    }

    .fx-drop-header {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;

      strong {
        font-size: 0.9rem;
      }

      span {
        font-size: 0.8rem;
        color: var(--fx-text-muted);
      }
    }

    .fx-detected-panel {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      padding-top: 0.65rem;
      border-top: 1px solid var(--fx-border);
    }

    .fx-detected-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .fx-compatible-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .fx-compat-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.42rem 0.72rem;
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

    .fx-quick-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 1.25rem;
      align-items: center;
    }

    .fx-quick-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }

    .fx-quick-label {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--fx-text-subtle);
    }

    .fx-catalog__toolbar {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }

    .fx-search-wrap {
      position: relative;
      display: flex;
      align-items: center;

      input {
        width: 100%;
        min-height: 44px;
        padding: 0.55rem 0.9rem 0.55rem 2.5rem;
        border-radius: var(--fx-radius-md);
        border: 1px solid var(--fx-border-strong);
        background: var(--fx-bg-elevated);
        color: var(--fx-text);
        font-family: inherit;
        font-size: 0.94rem;

        &:focus {
          outline: none;
          border-color: var(--fx-accent);
          box-shadow: 0 0 0 3px var(--fx-accent-soft);
        }
      }
    }

    .fx-search-icon {
      position: absolute;
      left: 0.85rem;
      color: var(--fx-text-subtle);
      pointer-events: none;
    }

    .fx-categories {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .fx-cat-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.42rem 0.82rem;
      border-radius: 999px;
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-elevated);
      color: var(--fx-text-muted);
      font-family: inherit;
      font-size: 0.83rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--fx-motion-fast) var(--fx-ease);

      &:hover {
        border-color: var(--fx-border-strong);
        color: var(--fx-text);
      }

      &.is-active {
        background: var(--fx-accent);
        color: var(--fx-accent-contrast);
        border-color: var(--fx-accent);
      }
    }

    .fx-tools-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: 0.95rem;
    }

    .fx-tool-card {
      background: var(--fx-bg-elevated);
      border: 1px solid var(--fx-border);
      border-radius: var(--fx-radius-lg);
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      transition: border-color var(--fx-motion-fast) var(--fx-ease), transform var(--fx-motion-fast) var(--fx-ease);

      &:hover {
        border-color: var(--fx-accent);
        transform: translateY(-1px);
      }
    }

    .fx-tool-card__head {
      display: flex;
      align-items: center;
      gap: 0.55rem;
    }

    .fx-tool-card__icon {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--fx-accent-soft);
      color: var(--fx-accent);
      display: inline-grid;
      place-items: center;
      flex-shrink: 0;
    }

    .fx-tool-card__meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      flex: 1;
    }

    .is-fav {
      color: var(--fx-warning) !important;
    }

    .fx-tool-card__title {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;

      a {
        color: inherit;
        text-decoration: none;

        &:hover {
          color: var(--fx-accent);
        }
      }
    }

    .fx-tool-card__desc {
      margin: 0;
      font-size: 0.86rem;
      color: var(--fx-text-muted);
      flex: 1;
    }

    .fx-tool-card__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding-top: 0.6rem;
      border-top: 1px solid var(--fx-border);
    }

    .fx-formats {
      font-size: 0.74rem;
      color: var(--fx-text-subtle);
    }
  `,
})
export class HomeComponent {
  readonly registry = inject(ToolRegistryService);
  readonly preferences = inject(PreferencesService);
  private readonly handoff = inject(WorkspaceHandoffService);
  private readonly router = inject(Router);

  readonly categories = FLUXEN_CATEGORIES;
  readonly searchQuery = signal('');
  readonly selectedCategory = signal<FileCategory | 'all'>('all');

  readonly droppedFiles = signal<readonly File[]>([]);
  readonly detectedFiles = signal<readonly DetectedFileInfo[]>([]);

  readonly hasMismatch = computed(() => this.detectedFiles().some((d) => d.extensionMismatch));

  readonly compatibleTools = computed(() => {
    const formats = this.detectedFiles().map((d) => d.detectedFormatId);
    return this.registry.findCompatibleToolsForFormats(formats);
  });

  readonly filteredTools = computed(() =>
    this.registry.search(this.searchQuery(), this.selectedCategory())
  );

  readonly favoriteTools = computed(() =>
    this.preferences
      .favoriteToolIds()
      .map((id) => this.registry.getTool(id))
      .filter((t): t is ToolDefinition => Boolean(t))
  );

  readonly recentTools = computed(() =>
    this.preferences
      .recentToolIds()
      .map((id) => this.registry.getTool(id))
      .filter((t): t is ToolDefinition => Boolean(t))
      .slice(0, 5)
  );

  async onQuickFilesSelected(files: readonly File[] | null): Promise<void> {
    const list = files ?? [];
    this.droppedFiles.set(list);
    if (list.length === 0) {
      this.detectedFiles.set([]);
      return;
    }
    const inspected = await Promise.all(list.map((f) => inspectFileMagic(f)));
    this.detectedFiles.set(inspected);
  }

  clearQuickFiles(): void {
    this.droppedFiles.set([]);
    this.detectedFiles.set([]);
  }

  openToolWithFiles(tool: ToolDefinition): void {
    this.handoff.setPendingFiles(this.droppedFiles());
    void this.router.navigate(['/tool', tool.id]);
  }

  resetSearch(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
  }

  categoryLabel(category: FileCategory): string {
    return this.categories.find((c) => c.id === category)?.label ?? category;
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }
}
