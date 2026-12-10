import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AUDIO_CONVERT_DEFINITION } from './audio-convert.definition';
import { AudioTargetFormat, convertAudioFormat } from './audio-convert.logic';

@Component({
  selector: 'fx-feat-audio-convert',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './audio-convert.component.html',
  styleUrl: './audio-convert.component.scss',
})
export class AudioConvertComponent implements OnDestroy {
  readonly definition = AUDIO_CONVERT_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly target = signal<AudioTargetFormat>('wav');
  readonly progress = signal(0);
  readonly output = signal<{ blob: Blob; outputName: string } | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onTarget(e: Event): void { this.target.set((e.target as HTMLSelectElement).value as AudioTargetFormat); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.progress.set(0);
    this.errorMessage.set(null);
    try {
      const res = await convertAudioFormat(f, this.target(), (p) => this.progress.set(p));
      const prev = this.previewUrl();
      if (prev) URL.revokeObjectURL(prev);
      this.output.set(res);
      this.previewUrl.set(URL.createObjectURL(res.blob));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al convertir audio.');
    } finally {
      this.busy.set(false);
    }
  }

  download(): void { const o = this.output(); if (o) triggerBlobDownload(o.blob, o.outputName); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
