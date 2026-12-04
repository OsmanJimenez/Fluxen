import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { ProcessingOutputItem } from '../../core/models/task.model';
import { formatBytes } from '../../core/utilities/file-magic';

@Component({
  selector: 'fx-media-preview',
  standalone: true,
  imports: [AtralumeBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-media-prev">
      <div class="fx-row" style="justify-content: space-between;">
        <strong>{{ mediaType() === 'video' ? 'Previsualización de video' : 'Previsualización de audio' }}</strong>
        <div class="fx-row">
          @if (primaryFile(); as f) {
            <atr-badge tone="neutral" appearance="outlined" size="small">
              {{ formatSize(f.size) }}
            </atr-badge>
          }
          @if (durationSec() !== null) {
            <atr-badge tone="info" appearance="soft" size="small">
              {{ formatDuration(durationSec()!) }}
            </atr-badge>
          }
          @if (resolution()) {
            <atr-badge tone="primary" appearance="soft" size="small">
              {{ resolution() }}
            </atr-badge>
          }
        </div>
      </div>

      @if (originalUrl(); as url) {
        <div class="fx-media-grid" [class.has-result]="resultMedia()">
          <div class="fx-media-box">
            <span class="fx-media-label">Original · {{ primaryFile()!.name }}</span>
            @if (mediaType() === 'video') {
              <video
                [src]="url"
                controls
                preload="metadata"
                class="fx-video-el"
                (loadedmetadata)="onVideoMeta($event)"
              ></video>
            } @else {
              <audio
                [src]="url"
                controls
                preload="metadata"
                class="fx-audio-el"
                (loadedmetadata)="onAudioMeta($event)"
              ></audio>
            }
          </div>

          @if (resultMedia(); as res) {
            <div class="fx-media-box fx-media-box--result">
              <span class="fx-media-label">
                Resultado · {{ res.fileName }} ({{ formatSize(res.blob.size) }})
              </span>
              @if (res.mimeType.startsWith('video/')) {
                <video [src]="res.objectUrl" controls preload="metadata" class="fx-video-el"></video>
              } @else {
                <audio [src]="res.objectUrl" controls preload="metadata" class="fx-audio-el"></audio>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .fx-media-prev {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .fx-media-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.75rem;

      &.has-result {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        @media (max-width: 720px) {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    }

    .fx-media-box {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      padding: 0.7rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
    }

    .fx-media-box--result {
      border-color: var(--fx-accent);
    }

    .fx-media-label {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--fx-text-muted);
      word-break: break-word;
    }

    .fx-video-el {
      width: 100%;
      max-height: 320px;
      border-radius: 8px;
      background: #000000;
    }

    .fx-audio-el {
      width: 100%;
    }
  `,
})
export class MediaPreviewComponent implements OnDestroy {
  readonly files = input<readonly File[]>([]);
  readonly outputs = input<readonly ProcessingOutputItem[]>([]);
  readonly mediaType = input<'video' | 'audio'>('video');

  readonly originalUrl = signal<string | null>(null);
  readonly durationSec = signal<number | null>(null);
  readonly resolution = signal<string | null>(null);

  readonly primaryFile = computed(() => this.files()[0] ?? null);
  readonly resultMedia = computed(() =>
    this.outputs().find((o) => o.mimeType.startsWith('video/') || o.mimeType.startsWith('audio/')) ?? null
  );

  constructor() {
    effect(() => {
      const f = this.primaryFile();
      this.cleanup();
      this.durationSec.set(null);
      this.resolution.set(null);
      if (f && typeof URL !== 'undefined') {
        this.originalUrl.set(URL.createObjectURL(f));
      }
    });
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  onVideoMeta(event: Event): void {
    const el = event.target as HTMLVideoElement;
    if (Number.isFinite(el.duration)) this.durationSec.set(el.duration);
    if (el.videoWidth > 0 && el.videoHeight > 0) {
      this.resolution.set(`${el.videoWidth} × ${el.videoHeight}`);
    }
  }

  onAudioMeta(event: Event): void {
    const el = event.target as HTMLAudioElement;
    if (Number.isFinite(el.duration)) this.durationSec.set(el.duration);
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  formatDuration(sec: number): string {
    const mins = Math.floor(sec / 60);
    const rem = Math.floor(sec % 60);
    return `${mins}:${String(rem).padStart(2, '0')}`;
  }

  private cleanup(): void {
    const u = this.originalUrl();
    if (u && typeof URL !== 'undefined') {
      URL.revokeObjectURL(u);
    }
    this.originalUrl.set(null);
  }
}
