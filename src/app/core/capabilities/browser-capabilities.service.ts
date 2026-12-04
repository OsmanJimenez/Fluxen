import { Injectable, signal } from '@angular/core';

export interface BrowserCapabilityReport {
  readonly webAssembly: boolean;
  readonly webWorkers: boolean;
  readonly webCrypto: boolean;
  readonly webCodecs: boolean;
  readonly offscreenCanvas: boolean;
  readonly webAudio: boolean;
  readonly webGpu: boolean;
  readonly opfs: boolean;
  readonly serviceWorker: boolean;
  readonly crossOriginIsolated: boolean;
  readonly sharedArrayBuffer: boolean;
  readonly hardwareConcurrency: number;
}

@Injectable({ providedIn: 'root' })
export class BrowserCapabilitiesService {
  readonly online = signal<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  readonly capabilities: BrowserCapabilityReport;

  constructor() {
    this.capabilities = this.detect();
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => this.online.set(true));
      window.addEventListener('offline', () => this.online.set(false));
    }
  }

  private detect(): BrowserCapabilityReport {
    const g = globalThis as Record<string, unknown>;
    const nav = typeof navigator !== 'undefined' ? (navigator as unknown as Record<string, unknown>) : {};
    const storage = nav['storage'] as Record<string, unknown> | undefined;

    return {
      webAssembly: typeof WebAssembly !== 'undefined',
      webWorkers: typeof Worker !== 'undefined',
      webCrypto: typeof crypto !== 'undefined' && typeof crypto.subtle !== 'undefined',
      webCodecs: typeof g['VideoEncoder'] === 'function' && typeof g['VideoDecoder'] === 'function',
      offscreenCanvas: typeof g['OffscreenCanvas'] === 'function',
      webAudio: typeof g['AudioContext'] === 'function' || typeof g['webkitAudioContext'] === 'function',
      webGpu: Boolean(nav['gpu']),
      opfs: Boolean(storage && typeof storage['getDirectory'] === 'function'),
      serviceWorker: Boolean(nav['serviceWorker']),
      crossOriginIsolated: Boolean(g['crossOriginIsolated']),
      sharedArrayBuffer: typeof g['SharedArrayBuffer'] !== 'undefined',
      hardwareConcurrency:
        typeof navigator !== 'undefined' && navigator.hardwareConcurrency
          ? navigator.hardwareConcurrency
          : 2,
    };
  }

  hasCapability(key: string): boolean {
    switch (key) {
      case 'webAssembly':
        return this.capabilities.webAssembly;
      case 'webWorkers':
        return this.capabilities.webWorkers;
      case 'webCrypto':
        return this.capabilities.webCrypto;
      case 'webCodecs':
        return this.capabilities.webCodecs;
      case 'offscreenCanvas':
        return this.capabilities.offscreenCanvas;
      case 'webAudio':
        return this.capabilities.webAudio;
      case 'crossOriginIsolated':
        return this.capabilities.crossOriginIsolated;
      default:
        return true;
    }
  }

  getMissingCapabilities(required: readonly string[]): string[] {
    return required.filter((cap) => !this.hasCapability(cap));
  }
}

