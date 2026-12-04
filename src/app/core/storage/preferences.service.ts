import { Injectable, effect, signal } from '@angular/core';

export type FluxenTheme = 'system' | 'light' | 'dark';

const THEME_KEY = 'fluxen.theme';
const FAVORITES_KEY = 'fluxen.favorites';
const RECENTS_KEY = 'fluxen.recents';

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
  }

  cycleTheme(): void {
    const order: readonly FluxenTheme[] = ['system', 'light', 'dark'];
    const currentIdx = order.indexOf(this.theme());
    this.theme.set(order[(currentIdx + 1) % order.length]);
  }

  setTheme(theme: FluxenTheme): void {
    this.theme.set(theme);
  }

  toggleFavorite(toolId: string): void {
    const current = this.favoriteToolIds();
    if (current.includes(toolId)) {
      this.favoriteToolIds.set(current.filter((id) => id !== toolId));
    } else {
      this.favoriteToolIds.set([toolId, ...current].slice(0, 12));
    }
  }

  isFavorite(toolId: string): boolean {
    return this.favoriteToolIds().includes(toolId);
  }

  recordRecent(toolId: string): void {
    const filtered = this.recentToolIds().filter((id) => id !== toolId);
    this.recentToolIds.set([toolId, ...filtered].slice(0, 8));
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

