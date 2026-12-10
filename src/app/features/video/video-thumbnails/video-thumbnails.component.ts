import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIDEO_THUMBNAILS_DEFINITION } from './video-thumbnails.definition';
import { computeEvenThumbnailTimes } from './video-thumbnails.logic';

@Component({
  selector: 'fx-feat-video-thumbnails',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-thumbnails.component.html',
  styleUrl: './video-thumbnails.component.scss',
})
export class VideoThumbnailsComponent implements OnDestroy {
  readonly definition = VIDEO_THUMBNAILS_DEFINITION;
  readonly count = signal(6);
  readonly thumbs = signal<{ time: number; dataUrl: string }[]>([]);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);
  private objUrl: string | null = null;

  onCount(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.count.set(Math.max(2, Math.min(16, Math.round(v)))); }

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    this.thumbs.set([]);
    try {
      if (this.objUrl) URL.revokeObjectURL(this.objUrl);
      this.objUrl = URL.createObjectURL(f);
      const video = document.createElement('video');
      video.src = this.objUrl;
      video.muted = true;
      await new Promise<void>((res, rej) => {
        video.onloadedmetadata = () => res();
        video.onerror = () => rej(new Error('No se pudo cargar el video.'));
      });
      const times = computeEvenThumbnailTimes(video.duration, this.count());
      const out: { time: number; dataUrl: string }[] = [];
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(480, video.videoWidth || 320);
      canvas.height = Math.round((canvas.width / Math.max(1, video.videoWidth)) * (video.videoHeight || 180));
      const ctx = canvas.getContext('2d');
      for (const t of times) {
        await new Promise<void>((res) => {
          video.onseeked = () => res();
          video.currentTime = t;
        });
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
        out.push({ time: t, dataUrl: canvas.toDataURL('image/png') });
      }
      this.thumbs.set(out);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar miniaturas.');
    } finally {
      this.busy.set(false);
      i.value = '';
    }
  }

  async downloadOne(item: { time: number; dataUrl: string }): Promise<void> {
    const res = await fetch(item.dataUrl);
    triggerBlobDownload(await res.blob(), `thumb-${item.time}s.png`);
  }

  ngOnDestroy(): void { if (this.objUrl) URL.revokeObjectURL(this.objUrl); }
}
