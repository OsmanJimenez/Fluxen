import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeEmptyState } from '@osmanjimenez/atralume/empty-state';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';
import { ToolRegistryService } from '../../core/registries/tool-registry.service';
import { CatalogViewMode, PreferencesService } from '../../core/storage/preferences.service';
import { ToolSearchService } from '../search/tool-search.service';
import {
  CATEGORY_GROUPS,
  groupToolsBySubcategory,
  IntentId,
  matchesIntent,
  TOOL_INTENTS,
} from './catalog-discovery.model';
import { ToolItemComponent } from './components/tool-item.component';

export type CatalogSort = 'relevance' | 'name' | 'recent' | 'favorites' | 'frequent';

const PAGE_SIZE = 48;

@Component({
  selector: 'fx-catalog',
  standalone: true,
  imports: [
    FormsModule,
    AtralumeButton,
    AtralumeEmptyState,
    AtralumeIcon,
    ToolItemComponent,
  ],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  readonly registry = inject(ToolRegistryService);
  readonly preferences = inject(PreferencesService);
  private readonly searchService = inject(ToolSearchService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly categoryGroups = CATEGORY_GROUPS;
  readonly intents = TOOL_INTENTS;

  readonly selectedCategory = signal<FileCategory | 'all' | 'favorites'>('all');
  readonly selectedIntent = signal<IntentId | 'all'>('all');
  readonly searchQuery = signal('');
  readonly sortBy = signal<CatalogSort>('relevance');
  readonly visibleLimit = signal(PAGE_SIZE);
  readonly mobileSidebarOpen = signal(false);

  readonly viewMode = computed<CatalogViewMode>(() => this.preferences.catalogViewMode());

  constructor() {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const cat = params.get('category');
        const intent = params.get('intent');
        const q = params.get('q');
        const sort = params.get('sort');

        if (cat === 'favorites' || (cat && this.registry.getCategoryMeta(cat as FileCategory))) {
          this.selectedCategory.set(cat as FileCategory | 'favorites');
        } else if (cat === 'all') {
          this.selectedCategory.set('all');
        }

        if (intent && TOOL_INTENTS.some((i) => i.id === intent)) {
          this.selectedIntent.set(intent as IntentId);
        } else if (!intent) {
          this.selectedIntent.set('all');
        }

        if (q !== null) this.searchQuery.set(q);
        if (sort && ['relevance', 'name', 'recent', 'favorites', 'frequent'].includes(sort)) {
          this.sortBy.set(sort as CatalogSort);
        }
        this.visibleLimit.set(PAGE_SIZE);
      });
  }

  readonly currentCategoryMeta = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'all' || cat === 'favorites') return null;
    return this.registry.getCategoryMeta(cat) ?? null;
  });

  readonly currentIntentMeta = computed(() => {
    const intent = this.selectedIntent();
    if (intent === 'all') return null;
    return TOOL_INTENTS.find((i) => i.id === intent) ?? null;
  });

  readonly filteredTools = computed<readonly ToolDefinition[]>(() => {
    const cat = this.selectedCategory();
    const intent = this.selectedIntent();
    const q = this.searchQuery().trim();
    const sort = this.sortBy();

    let pool: readonly ToolDefinition[];
    if (cat === 'favorites') {
      const favs = new Set(this.preferences.favoriteToolIds());
      pool = this.registry.getAvailableTools().filter((t) => favs.has(t.id));
    } else if (cat === 'all') {
      pool = this.registry.getAvailableTools();
    } else {
      pool = this.registry.getByCategory(cat);
    }

    if (intent !== 'all') {
      pool = pool.filter((t) => matchesIntent(t, intent));
    }

    const searched = q
      ? this.searchService.search(q, { pool }).map((r) => r.tool)
      : [...pool];

    if (sort === 'relevance' && q) {
      return searched;
    }

    const copy = [...searched];
    if (sort === 'name' || (sort === 'relevance' && !q)) {
      copy.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    } else if (sort === 'favorites') {
      copy.sort((a, b) => Number(this.preferences.isFavorite(b.id)) - Number(this.preferences.isFavorite(a.id)) || a.name.localeCompare(b.name, 'es'));
    } else if (sort === 'recent') {
      const recents = this.preferences.recentToolIds();
      const idx = (id: string) => { const i = recents.indexOf(id); return i === -1 ? 999 : i; };
      copy.sort((a, b) => idx(a.id) - idx(b.id) || a.name.localeCompare(b.name, 'es'));
    } else if (sort === 'frequent') {
      copy.sort((a, b) => this.preferences.getUsageCount(b.id) - this.preferences.getUsageCount(a.id) || a.name.localeCompare(b.name, 'es'));
    }
    return copy;
  });

  readonly subcategoryGroups = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'all' || cat === 'favorites') return [];
    if (this.searchQuery().trim() || this.selectedIntent() !== 'all') return [];
    if (this.sortBy() !== 'relevance' && this.sortBy() !== 'name') return [];
    return groupToolsBySubcategory(cat, this.filteredTools());
  });

  readonly visibleTools = computed(() => this.filteredTools().slice(0, this.visibleLimit()));
  readonly hasMore = computed(() => this.filteredTools().length > this.visibleLimit());

  getCategoryMeta(id: FileCategory) {
    return this.registry.getCategoryMeta(id);
  }

  getCategoryCount(id: FileCategory): number {
    return this.registry.getByCategory(id).length;
  }

  selectCategory(cat: FileCategory | 'all' | 'favorites'): void {
    this.selectedCategory.set(cat);
    this.visibleLimit.set(PAGE_SIZE);
    this.mobileSidebarOpen.set(false);
    this.syncQueryParams();
  }

  selectIntent(intent: IntentId | 'all'): void {
    this.selectedIntent.set(this.selectedIntent() === intent ? 'all' : intent);
    this.visibleLimit.set(PAGE_SIZE);
    this.syncQueryParams();
  }

  onSearchChange(q: string): void {
    this.searchQuery.set(q);
    this.visibleLimit.set(PAGE_SIZE);
  }

  setViewMode(mode: CatalogViewMode): void {
    this.preferences.setCatalogViewMode(mode);
  }

  loadMore(): void {
    this.visibleLimit.update((n) => n + PAGE_SIZE);
  }

  resetAll(): void {
    this.selectedCategory.set('all');
    this.selectedIntent.set('all');
    this.searchQuery.set('');
    this.sortBy.set('relevance');
    this.visibleLimit.set(PAGE_SIZE);
    this.syncQueryParams();
  }

  private syncQueryParams(): void {
    const cat = this.selectedCategory();
    const intent = this.selectedIntent();
    const q = this.searchQuery().trim();
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        category: cat !== 'all' ? cat : null,
        intent: intent !== 'all' ? intent : null,
        q: q || null,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
