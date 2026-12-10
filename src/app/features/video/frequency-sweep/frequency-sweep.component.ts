import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FREQUENCY_SWEEP_DEFINITION } from './frequency-sweep.definition';
import { synthesizeFrequencySweepWav } from './frequency-sweep.logic';

@Component({
  selector: 'fx-feat-frequency-sweep',
  standalone: true,
  imports: [AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './frequency-sweep.component.html',
  styleUrl: './frequency-sweep.component.scss',
})
export class FrequencySweepComponent implements OnDestroy {
  readonly definition = FREQUENCY_SWEEP_DEFINITION;
  readonly startHz = signal(100);
  readonly endHz = signal(8000);
  readonly durationSec = signal(5);
  readonly blob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);

  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }

  generate(): void {
    const { blob } = synthesizeFrequencySweepWav(this.startHz(), this.endHz(), this.durationSec());
    const prev = this.previewUrl();
    if (prev) URL.revokeObjectURL(prev);
    this.blob.set(blob);
    this.previewUrl.set(URL.createObjectURL(blob));
  }

  download(): void { const b = this.blob(); if (b) triggerBlobDownload(b, `sweep-${this.startHz()}-${this.endHz()}hz.wav`); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
