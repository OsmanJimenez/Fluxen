import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeEmptyState } from '@osmanjimenez/atralume/empty-state';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeIconButton } from '@osmanjimenez/atralume/icon-button';
import { AtralumeTooltip } from '@osmanjimenez/atralume/tooltip';
import { DetectedFileInfo, FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';
import {
  ConversionShortcut,
  FLUXEN_CATEGORIES,
  ToolRegistryService,
} from '../../core/registries/tool-registry.service';
import { PreferencesService } from '../../core/storage/preferences.service';
import { formatBytes, inspectFileMagic } from '../../core/utilities/file-magic';
import { FilePickerComponent } from '../../shared/components/file-picker.component';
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
    FilePickerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <section class="fx-hero fx-card">
        <div class="fx-hero__copy">
          <h1>Procesa tus archivos directamente en el navegador.</h1>
          <p>
            Visualiza, organiza, convierte, comprime y encadena operaciones sobre PDF, imágenes, Office,
            video, audio, ZIP y datos sin subir nada a ningún servidor.
          </p>
          <div class="fx-row">
            <atr-badge tone="success" appearance="soft" size="small">
              100 % privado y local
            </atr-badge>
            <atr-badge tone="neutral" appearance="outlined" size="small">
              {{ registry.getAvailableTools().length }} herramientas listas
            </atr-badge>
          </div>
        </div>

        <div class="fx-hero__drop">
          <fx-file-picker
            [files]="droppedFiles()"
            [multiple]="true"
            [showList]="false"
            emptyTitle="Empieza con tus archivos"
            filledTitle="Archivos detectados"
            hint="Arrastra cualquier archivo para ver únicamente las operaciones compatibles."
            buttonLabel="Seleccionar archivos"
            addMoreLabel="Añadir archivos"
            (filesChange)="onQuickFilesSelected($event)"
          />

          @if (detectedFiles().length > 0) {
            <div class="fx-detected-panel">
              <div class="fx-detected-header">
                <div class="fx-row">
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
                  Al menos un archivo tiene una extensión distinta a su firma binaria real. Fluxen muestra herramientas para su formato real.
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
            <label for="fx-tool-search" class="fx-sr-only">Buscar herramienta o conversión</label>
            <input
              id="fx-tool-search"
              type="search"
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              placeholder="Buscar herramienta o ruta (ej. Unir PDF, PNG a JPG, WebP a PNG, Abrir ZIP, SHA-256)..."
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
                [style.--cat-color]="cat.color"
                (click)="selectCategory(cat.id)"
              >
                <span class="fx-cat-dot" [style.background]="cat.color" aria-hidden="true"></span>
                <span>{{ cat.label }}</span>
                <span class="fx-cat-count">{{ registry.getByCategory(cat.id).length }}</span>
              </button>
            }
          </div>
        </div>

        @if (matchingShortcuts().length > 0) {
          <div class="fx-shortcuts-bar">
            <span class="fx-quick-label">Accesos directos de conversión</span>
            <div class="fx-row">
              @for (sc of matchingShortcuts(); track sc.id) {
                <button
                  type="button"
                  atrButton
                  appearance="outlined"
                  size="small"
                  (click)="openShortcut(sc)"
                >
                  {{ sc.label }}
                </button>
              }
            </div>
          </div>
        }

        @if (filteredTools().length === 0) {
          <atr-empty-state
            title="Sin herramientas coincidentes"
            description="Prueba con otro formato (PDF, PNG, DOCX, MP4, ZIP, CSV) o muestra todo el catálogo."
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
            @for (tool of visibleTools(); track tool.id) {
              <article
                class="fx-tool-card"
                [style.--card-accent]="categoryColor(tool.category)"
                (click)="navigateToTool(tool.id)"
              >
                <div class="fx-tool-card__head">
                  <span class="fx-tool-card__icon" aria-hidden="true">
                    <atr-icon [name]="tool.icon" />
                  </span>
                  <span class="fx-tool-card__cat">{{ categoryLabel(tool.category) }}</span>
                  <button
                    type="button"
                    atrIconButton
                    [atrTooltip]="preferences.isFavorite(tool.id) ? 'Quitar de favoritos' : 'Añadir a favoritos'"
                    [tooltipId]="'fav-' + tool.id"
                    [attr.aria-label]="preferences.isFavorite(tool.id) ? 'Quitar ' + tool.name + ' de favoritos' : 'Añadir ' + tool.name + ' a favoritos'"
                    [class.is-fav]="preferences.isFavorite(tool.id)"
                    (click)="toggleFav($event, tool.id)"
                  >
                    <atr-icon name="fx-star" />
                  </button>
                </div>

                <h2 class="fx-tool-card__title">
                  <a [routerLink]="['/tool', tool.id]" (click)="$event.stopPropagation()">{{ tool.name }}</a>
                </h2>
                <p class="fx-tool-card__desc">{{ tool.shortDescription }}</p>

                <div class="fx-tool-card__foot">
                  <span class="fx-mono fx-formats">
                    {{ tool.inputFormats.join(', ').toUpperCase() }} → {{ tool.outputFormats.join(', ').toUpperCase() }}
                  </span>
                  @if (tool.fidelity === 'structural') {
                    <atr-badge tone="warning" appearance="soft" size="small">Estructural</atr-badge>
                  }
                </div>
              </article>
            }
          </div>

          @if (hasMoreTools()) {
            <div class="fx-load-more">
              <span class="fx-muted">
                Mostrando {{ visibleTools().length }} de {{ filteredTools().length }} herramientas
              </span>
              <button type="button" atrButton appearance="outlined" (click)="showMore()">
                Mostrar más herramientas
              </button>
            </div>
          }
        }
      </section>
    </div>
  `,
  styles: `
    .fx-hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      gap: 1.5rem;
      align-items: center;
      padding: 1.35rem;
    }

    @media (max-width: 920px) {
      .fx-hero {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .fx-hero__copy {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;

      h1 {
        margin: 0;
        font-size: clamp(1.4rem, 2.5vw, 1.95rem);
        line-height: 1.18;
        letter-spacing: -0.025em;
      }

      p {
        margin: 0;
        color: var(--fx-text-muted);
        font-size: 0.94rem;
      }
    }

    .fx-hero__drop {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }

    .fx-detected-panel {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      padding: 0.75rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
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
      padding: 0.4rem 0.72rem;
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

    .fx-quick-bar,
    .fx-shortcuts-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: center;
    }

    .fx-quick-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
    }

    .fx-quick-label {
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--fx-text-subtle);
    }

    .fx-catalog__toolbar {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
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
      gap: 0.42rem;
      padding: 0.4rem 0.82rem;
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
        border-color: var(--cat-color, var(--fx-border-strong));
        color: var(--fx-text);
      }

      &.is-active {
        background: var(--cat-color, var(--fx-accent));
        color: #ffffff;
        border-color: var(--cat-color, var(--fx-accent));

        .fx-cat-dot {
          background: #ffffff !important;
        }
      }
    }

    .fx-cat-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .fx-tools-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
      gap: 0.9rem;
    }

    .fx-tool-card {
      background: var(--fx-bg-elevated);
      border: 1px solid var(--fx-border);
      border-top: 3px solid var(--card-accent, var(--fx-accent));
      border-radius: var(--fx-radius-lg);
      padding: 0.95rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
      cursor: pointer;
      transition: border-color var(--fx-motion-fast) var(--fx-ease), transform var(--fx-motion-fast) var(--fx-ease), box-shadow var(--fx-motion-fast) var(--fx-ease);

      &:hover {
        border-color: var(--card-accent, var(--fx-accent));
        transform: translateY(-2px);
        box-shadow: var(--fx-shadow-md);
      }
    }

    .fx-tool-card__head {
      display: flex;
      align-items: center;
      gap: 0.55rem;
    }

    .fx-tool-card__icon {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      background: color-mix(in srgb, var(--card-accent, var(--fx-accent)) 14%, transparent);
      color: var(--card-accent, var(--fx-accent));
      display: inline-grid;
      place-items: center;
      flex-shrink: 0;
    }

    .fx-tool-card__cat {
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--card-accent, var(--fx-text-muted));
      flex: 1;
    }

    .is-fav {
      color: var(--fx-warning) !important;
    }

    .fx-tool-card__title {
      margin: 0;
      font-size: 0.98rem;
      font-weight: 700;

      a {
        color: inherit;
        text-decoration: none;
      }
    }

    .fx-tool-card__desc {
      margin: 0;
      font-size: 0.84rem;
      color: var(--fx-text-muted);
      flex: 1;
    }

    .fx-tool-card__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding-top: 0.5rem;
      border-top: 1px solid var(--fx-border);
    }

    .fx-formats {
      font-size: 0.72rem;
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
  readonly visibleLimit = signal(36);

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

  readonly visibleTools = computed(() =>
    this.filteredTools().slice(0, this.visibleLimit())
  );

  readonly hasMoreTools = computed(() =>
    this.filteredTools().length > this.visibleLimit()
  );

  readonly matchingShortcuts = computed(() =>
    this.registry.searchShortcuts(this.searchQuery())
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

  async onQuickFilesSelected(files: readonly File[]): Promise<void> {
    this.droppedFiles.set(files);
    if (files.length === 0) {
      this.detectedFiles.set([]);
      return;
    }
    const inspected = await Promise.all(files.map((f) => inspectFileMagic(f)));
    this.detectedFiles.set(inspected);
  }

  clearQuickFiles(): void {
    this.droppedFiles.set([]);
    this.detectedFiles.set([]);
  }

  openToolWithFiles(tool: ToolDefinition): void {
    this.handoff.setPendingFiles(this.droppedFiles(), 'home', 'Inicio');
    void this.router.navigate(['/tool', tool.id]);
  }

  openShortcut(shortcut: ConversionShortcut): void {
    this.handoff.setTransfer({
      files: this.droppedFiles(),
      presetParams: shortcut.presetParams,
    });
    void this.router.navigate(['/tool', shortcut.id]);
  }

  navigateToTool(toolId: string): void {
    void this.router.navigate(['/tool', toolId]);
  }

  toggleFav(event: Event, toolId: string): void {
    event.stopPropagation();
    this.preferences.toggleFavorite(toolId);
  }

  selectCategory(category: FileCategory | 'all'): void {
    this.selectedCategory.set(category);
    this.visibleLimit.set(48);
  }

  showMore(): void {
    this.visibleLimit.update((v) => v + 48);
  }

  resetSearch(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
    this.visibleLimit.set(36);
  }

  categoryLabel(category: FileCategory): string {
    return this.registry.getCategoryMeta(category)?.label ?? category;
  }

  categoryColor(category: FileCategory): string {
    return this.registry.getCategoryMeta(category)?.color ?? '#4f46e5';
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }
}
