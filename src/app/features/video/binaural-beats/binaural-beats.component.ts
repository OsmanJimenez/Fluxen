import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BINAURAL_BEATS_DEFINITION } from './binaural-beats.definition';
import { synthesizeBinauralBeatWav } from './binaural-beats.logic';

@Component({
  selector: 'fx-feat-binaural-beats',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './binaural-beats.component.html',
  styleUrl: './binaural-beats.component.scss',
})
export class BinauralBeatsComponent implements OnDestroy {
  readonly definition = BINAURAL_BEATS_DEFINITION;
  readonly baseHz = signal(220);
  readonly beatHz = signal(10);
  readonly durationSec = signal(10);
  readonly blob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);

  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }

  generate(): void {
    const { blob } = synthesizeBinauralBeatWav(this.baseHz(), this.beatHz(), this.durationSec());
    const prev = this.previewUrl();
    if (prev) URL.revokeObjectURL(prev);
    this.blob.set(blob);
    this.previewUrl.set(URL.createObjectURL(blob));
  }

  download(): void { const b = this.blob(); if (b) triggerBlobDownload(b, `binaural-${this.baseHz()}hz-${this.beatHz()}hz.wav`); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
