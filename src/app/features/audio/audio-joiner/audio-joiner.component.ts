import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AUDIO_JOINER_DEFINITION } from './audio-joiner.definition';
import { joinAudioClips } from './audio-joiner.logic';

@Component({
  selector: 'fx-feat-audio-joiner',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './audio-joiner.component.html',
  styleUrl: './audio-joiner.component.scss',
})
export class AudioJoinerComponent implements OnDestroy {
  readonly definition = AUDIO_JOINER_DEFINITION;
  readonly files = signal<File[]>([]);
  readonly gapMs = signal(250);
  readonly outputBlob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFiles(e: Event): void { const i = e.target as HTMLInputElement; const picked = Array.from(i.files ?? []); if (picked.length) this.files.update((p) => [...p, ...picked]); i.value = ''; }
  onGap(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.gapMs.set(Math.max(0, v)); }
  remove(idx: number): void { this.files.update((p) => p.filter((_, i) => i !== idx)); }

  async join(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await joinAudioClips(this.files(), this.gapMs());
      const prev = this.previewUrl();
      if (prev) URL.revokeObjectURL(prev);
      this.outputBlob.set(blob);
      this.previewUrl.set(URL.createObjectURL(blob));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al unir los audios.');
    } finally {
      this.busy.set(false);
    }
  }

  download(): void { const b = this.outputBlob(); if (b) triggerBlobDownload(b, 'audio-unido.wav'); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
