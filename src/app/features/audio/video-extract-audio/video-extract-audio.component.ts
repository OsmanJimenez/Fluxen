import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIDEO_EXTRACT_AUDIO_DEFINITION } from './video-extract-audio.definition';
import { extractAudioTrackFromVideo } from './video-extract-audio.logic';

@Component({
  selector: 'fx-feat-video-extract-audio',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-extract-audio.component.html',
  styleUrl: './video-extract-audio.component.scss',
})
export class VideoExtractAudioComponent implements OnDestroy {
  readonly definition = VIDEO_EXTRACT_AUDIO_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly target = signal<'wav' | 'm4a' | 'ogg'>('wav');
  readonly progress = signal(0);
  readonly output = signal<{ blob: Blob; outputName: string } | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onTarget(e: Event): void { this.target.set((e.target as HTMLSelectElement).value as 'wav' | 'm4a' | 'ogg'); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.progress.set(0);
    this.errorMessage.set(null);
    try {
      const res = await extractAudioTrackFromVideo(f, this.target(), (p) => this.progress.set(p));
      const prev = this.previewUrl();
      if (prev) URL.revokeObjectURL(prev);
      this.output.set(res);
      this.previewUrl.set(URL.createObjectURL(res.blob));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al extraer pista de audio.');
    } finally {
      this.busy.set(false);
    }
  }

  download(): void { const o = this.output(); if (o) triggerBlobDownload(o.blob, o.outputName); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
