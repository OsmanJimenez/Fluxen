import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIDEO_FRAMES_DEFINITION } from './video-frames.definition';

@Component({
  selector: 'fx-feat-video-frames',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-frames.component.html',
  styleUrl: './video-frames.component.scss',
})
export class VideoFramesComponent implements OnDestroy {
  readonly definition = VIDEO_FRAMES_DEFINITION;
  readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('vid');
  readonly videoUrl = signal<string | null>(null);
  readonly frames = signal<{ time: string; dataUrl: string }[]>([]);

  onFile(e: Event): void {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    const prev = this.videoUrl();
    if (prev) URL.revokeObjectURL(prev);
    this.videoUrl.set(URL.createObjectURL(f));
    this.frames.set([]);
    i.value = '';
  }

  captureCurrentFrame(): void {
    const video = this.videoRef()?.nativeElement;
    if (!video || video.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')?.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/png');
    this.frames.update((prev) => [{ time: `${video.currentTime.toFixed(2)}s`, dataUrl }, ...prev]);
  }

  async downloadFrame(frame: { time: string; dataUrl: string }): Promise<void> {
    const res = await fetch(frame.dataUrl);
    triggerBlobDownload(await res.blob(), `frame-${frame.time}.png`);
  }

  ngOnDestroy(): void { const u = this.videoUrl(); if (u) URL.revokeObjectURL(u); }
}
