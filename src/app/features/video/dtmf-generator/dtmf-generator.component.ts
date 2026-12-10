import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DTMF_GENERATOR_DEFINITION } from './dtmf-generator.definition';
import { synthesizeDtmfSequenceWav } from './dtmf-generator.logic';

@Component({
  selector: 'fx-feat-dtmf-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dtmf-generator.component.html',
  styleUrl: './dtmf-generator.component.scss',
})
export class DtmfGeneratorComponent implements OnDestroy {
  readonly definition = DTMF_GENERATOR_DEFINITION;
  readonly sequence = signal('555-0199#');
  readonly toneMs = signal(140);
  readonly blob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly toneCount = signal(0);
  readonly errorMessage = signal<string | null>(null);

  onSeq(e: Event): void { this.sequence.set((e.target as HTMLInputElement).value); }
  onToneMs(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.toneMs.set(v); }

  generate(): void {
    this.errorMessage.set(null);
    try {
      const res = synthesizeDtmfSequenceWav(this.sequence(), this.toneMs(), 60);
      const prev = this.previewUrl();
      if (prev) URL.revokeObjectURL(prev);
      this.blob.set(res.blob);
      this.toneCount.set(res.toneCount);
      this.previewUrl.set(URL.createObjectURL(res.blob));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Secuencia DTMF inválida.');
    }
  }

  download(): void { const b = this.blob(); if (b) triggerBlobDownload(b, 'dtmf-tones.wav'); }
  ngOnDestroy(): void { const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
