import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeKbd } from '@osmanjimenez/atralume/kbd';
import { DetectedFileInfo, FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';
import {
  ConversionShortcut,
  ToolRegistryService,
} from '../../core/registries/tool-registry.service';
import { PreferencesService } from '../../core/storage/preferences.service';
import { formatBytes, inspectFileMagic } from '../../core/utilities/file-magic';
import { FilePickerComponent } from '../../shared/components/file-picker.component';
import { WorkspaceHandoffService } from '../../workspace/workspace-handoff.service';
import {
  CATEGORY_GROUPS,
  EDITORIAL_STARTER_IDS,
  IntentId,
  matchesIntent,
  TOOL_INTENTS,
} from '../catalog/catalog-discovery.model';
import { ToolItemComponent } from '../catalog/components/tool-item.component';
import { ToolSearchService } from '../search/tool-search.service';

@Component({
  selector: 'fx-home',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    AtralumeBadge,
    AtralumeButton,
    AtralumeIcon,
    AtralumeKbd,
    FilePickerComponent,
    ToolItemComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly registry = inject(ToolRegistryService);
  readonly preferences = inject(PreferencesService);
  private readonly searchService = inject(ToolSearchService);
  private readonly handoff = inject(WorkspaceHandoffService);
  private readonly router = inject(Router);

  readonly intents = TOOL_INTENTS;
  readonly categoryGroups = CATEGORY_GROUPS;

  readonly searchQuery = signal('');
  readonly droppedFiles = signal<File[]>([]);
  readonly detectedFiles = signal<DetectedFileInfo[]>([]);
  readonly showFileDrop = signal(false);

  readonly totalAvailable = computed(() => this.registry.getAvailableTools().length);

  readonly quickSearchMatches = computed(() => {
    const q = this.searchQuery().trim();
    if (!q) return [];
    return this.searchService.search(q, { limit: 8 }).map((r) => r.tool);
  });

  readonly totalSearchMatches = computed(() => {
    const q = this.searchQuery().trim();
    if (!q) return 0;
    return this.searchService.search(q).length;
  });

  readonly matchingShortcuts = computed<readonly ConversionShortcut[]>(() =>
    this.registry.searchShortcuts(this.searchQuery()),
  );

  readonly favoriteTools = computed(() =>
    this.preferences
      .favoriteToolIds()
      .map((id) => this.registry.getTool(id))
      .filter((t): t is ToolDefinition => Boolean(t && t.availability === 'available')),
  );

  readonly recentTools = computed(() =>
    this.preferences
      .recentToolIds()
      .map((id) => this.registry.getTool(id))
      .filter((t): t is ToolDefinition => Boolean(t && t.availability === 'available')),
  );

  readonly frequentTools = computed(() =>
    this.preferences
      .getFrequentToolIds(6)
      .map((id) => this.registry.getTool(id))
      .filter((t): t is ToolDefinition => Boolean(t && t.availability === 'available')),
  );

  readonly hasPersonalTools = computed(
    () => this.favoriteTools().length > 0 || this.recentTools().length > 0,
  );

  readonly editorialPicks = computed(() =>
    EDITORIAL_STARTER_IDS.map((id) => this.registry.getTool(id))
      .filter((t): t is ToolDefinition => Boolean(t && t.availability === 'available'))
      .slice(0, 6),
  );

  readonly compatibleTools = computed(() => {
    const formats = this.detectedFiles().map((d) => d.detectedFormatId);
    return this.registry.findCompatibleToolsForFormats(formats);
  });

  readonly topCompatibleTools = computed(() => this.compatibleTools().slice(0, 6));

  readonly hasMismatch = computed(() => this.detectedFiles().some((d) => d.extensionMismatch));

  readonly quickSuggestions = [
    'Unir PDF',
    'Comprimir imagen',
    'Quitar fondo',
    'Formatear JSON',
    'Código QR',
    'Eliminar EXIF',
  ] as const;

  getCategoryMeta(id: FileCategory) {
    return this.registry.getCategoryMeta(id);
  }

  getCategoryCount(id: FileCategory): number {
    return this.registry.getByCategory(id).length;
  }

  getIntentCount(intent: IntentId): number {
    return this.registry.getAvailableTools().filter((t) => matchesIntent(t, intent)).length;
  }

  applySuggestion(term: string): void {
    this.searchQuery.set(term);
  }

  submitSearch(): void {
    const q = this.searchQuery().trim();
    if (!q) {
      void this.router.navigate(['/catalog']);
      return;
    }
    const top = this.quickSearchMatches();
    if (top.length === 1) {
      this.preferences.recordRecent(top[0].id);
      void this.router.navigate(['/tool', top[0].id]);
      return;
    }
    void this.router.navigate(['/catalog'], { queryParams: { q } });
  }

  openShortcut(sc: ConversionShortcut): void {
    this.preferences.recordRecent(sc.targetToolId);
    void this.router.navigate(['/tool', sc.targetToolId], {
      queryParams: sc.presetParams,
    });
  }

  async onQuickFilesSelected(files: readonly File[]): Promise<void> {
    const list = [...files];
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
    this.preferences.recordRecent(tool.id);
    this.handoff.setPendingFiles(this.droppedFiles(), 'home', 'Inicio');
    void this.router.navigate(['/tool', tool.id]);
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }
}
