import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIDEO_CONVERT_DEFINITION } from './video-convert.definition';
import { convertVideoContainer } from './video-convert.logic';

@Component({
  selector: 'fx-feat-video-convert',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-convert.component.html',
  styleUrl: './video-convert.component.scss',
})
export class VideoConvertComponent implements OnDestroy {
  readonly definition = VIDEO_CONVERT_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly target = signal<'mp4' | 'webm'>('mp4');
  readonly progress = signal(0);
  readonly output = signal<{ blob: Blob; outputName: string } | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }
  onStr(t: { set(v: never): void }, e: Event): void { t.set((e.target as HTMLSelectElement).value as never); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.progress.set(0);
    this.errorMessage.set(null);
    try {
      const res = await convertVideoContainer(f, this.target(), (p) => this.progress.set(p));
      const prev = this.previewUrl();
      if (prev) URL.revokeObjectURL(prev);
      this.output.set(res);
      this.previewUrl.set(URL.createObjectURL(res.blob));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al procesar el video.');
    } finally {
      this.busy.set(false);
    }
  }

  download(): void { const o = this.output(); if (o) triggerBlobDownload(o.blob, o.outputName); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
