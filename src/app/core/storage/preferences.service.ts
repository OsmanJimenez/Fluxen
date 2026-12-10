import { Injectable, effect, signal } from '@angular/core';

export type FluxenTheme = 'system' | 'light' | 'dark';
export type CatalogViewMode = 'grid' | 'list';

const THEME_KEY = 'fluxen.theme';
const FAVORITES_KEY = 'fluxen.favorites';
const RECENTS_KEY = 'fluxen.recents';
const USAGE_KEY = 'fluxen.usage';
const CATALOG_VIEW_KEY = 'fluxen.catalogView';

export interface StorageSummary {
  readonly usageBytes: number | null;
  readonly quotaBytes: number | null;
  readonly cacheNames: readonly string[];
  readonly cacheEntryCount: number;
}

@Injectable({ providedIn: 'root' })
export class PreferencesService {
  readonly theme = signal<FluxenTheme>(this.loadTheme());
  readonly favoriteToolIds = signal<readonly string[]>(this.loadStringArray(FAVORITES_KEY));
  readonly recentToolIds = signal<readonly string[]>(this.loadStringArray(RECENTS_KEY));
  readonly toolUsageCounts = signal<Readonly<Record<string, number>>>(this.loadUsageMap());
  readonly catalogViewMode = signal<CatalogViewMode>(this.loadCatalogViewMode());

  constructor() {
    effect(() => {
      const value = this.theme();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-atr-theme', value);
      }
      this.saveRaw(THEME_KEY, value);
    });

    effect(() => {
      this.saveRaw(FAVORITES_KEY, JSON.stringify(this.favoriteToolIds()));
    });

    effect(() => {
      this.saveRaw(RECENTS_KEY, JSON.stringify(this.recentToolIds()));
    });

    effect(() => {
      this.saveRaw(USAGE_KEY, JSON.stringify(this.toolUsageCounts()));
    });

    effect(() => {
      this.saveRaw(CATALOG_VIEW_KEY, this.catalogViewMode());
    });
  }

  cycleTheme(): void {
    const order: readonly FluxenTheme[] = ['system', 'light', 'dark'];
    const currentIdx = order.indexOf(this.theme());
    this.theme.set(order[(currentIdx + 1) % order.length]);
  }

  setTheme(theme: FluxenTheme): void {
    this.theme.set(theme);
  }

  setCatalogViewMode(mode: CatalogViewMode): void {
    this.catalogViewMode.set(mode);
  }

  toggleFavorite(toolId: string): void {
    const current = this.favoriteToolIds();
    if (current.includes(toolId)) {
      this.favoriteToolIds.set(current.filter((id) => id !== toolId));
    } else {
      this.favoriteToolIds.set([toolId, ...current].slice(0, 48));
    }
  }

  isFavorite(toolId: string): boolean {
    return this.favoriteToolIds().includes(toolId);
  }

  /** Records a meaningful tool activation (opening or running a tool, never passive impressions). */
  recordRecent(toolId: string): void {
    const filtered = this.recentToolIds().filter((id) => id !== toolId);
    this.recentToolIds.set([toolId, ...filtered].slice(0, 12));
    const current = this.toolUsageCounts();
    this.toolUsageCounts.set({
      ...current,
      [toolId]: (current[toolId] ?? 0) + 1,
    });
  }

  getUsageCount(toolId: string): number {
    return this.toolUsageCounts()[toolId] ?? 0;
  }

  getFrequentToolIds(limit = 6): readonly string[] {
    return Object.entries(this.toolUsageCounts())
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id]) => id);
  }

  async inspectLocalStorage(): Promise<StorageSummary> {
    let usageBytes: number | null = null;
    let quotaBytes: number | null = null;

    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      try {
        const estimate = await navigator.storage.estimate();
        usageBytes = estimate.usage ?? null;
        quotaBytes = estimate.quota ?? null;
      } catch {
        // Ignore browser estimate restrictions
      }
    }

    let cacheNames: string[] = [];
    let cacheEntryCount = 0;
    if (typeof caches !== 'undefined') {
      try {
        cacheNames = await caches.keys();
        for (const name of cacheNames) {
          const cache = await caches.open(name);
          const keys = await cache.keys();
          cacheEntryCount += keys.length;
        }
      } catch {
        // Ignore cache inspection restrictions
      }
    }

    return {
      usageBytes,
      quotaBytes,
      cacheNames,
      cacheEntryCount,
    };
  }

  async clearCaches(): Promise<number> {
    if (typeof caches === 'undefined') return 0;
    const keys = await caches.keys();
    let deleted = 0;
    for (const key of keys) {
      if (await caches.delete(key)) {
        deleted++;
      }
    }
    return deleted;
  }

  resetPreferences(): void {
    this.theme.set('system');
    this.favoriteToolIds.set([]);
    this.recentToolIds.set([]);
    this.toolUsageCounts.set({});
    this.catalogViewMode.set('grid');
  }

  private loadCatalogViewMode(): CatalogViewMode {
    const raw = this.readRaw(CATALOG_VIEW_KEY);
    return raw === 'list' ? 'list' : 'grid';
  }

  private loadUsageMap(): Readonly<Record<string, number>> {
    const raw = this.readRaw(USAGE_KEY);
    if (!raw) return {};
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
      const clean: Record<string, number> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'number' && Number.isFinite(v) && v > 0) clean[k] = Math.floor(v);
      }
      return clean;
    } catch {
      return {};
    }
  }

  private loadTheme(): FluxenTheme {
    const raw = this.readRaw(THEME_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
    return 'system';
  }

  private loadStringArray(key: string): readonly string[] {
    const raw = this.readRaw(key);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
    } catch {
      return [];
    }
  }

  private readRaw(key: string): string | null {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }

  private saveRaw(key: string, value: string): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch {
      // Ignore quota / privacy mode errors
    }
  }
}

