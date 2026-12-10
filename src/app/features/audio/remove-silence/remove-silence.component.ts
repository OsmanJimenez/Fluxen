import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REMOVE_SILENCE_DEFINITION } from './remove-silence.definition';
import { stripAudioSilence } from './remove-silence.logic';

@Component({
  selector: 'fx-feat-remove-silence',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-silence.component.html',
  styleUrl: './remove-silence.component.scss',
})
export class RemoveSilenceComponent implements OnDestroy {
  readonly definition = REMOVE_SILENCE_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly thresholdDb = signal(-40);
  readonly outputBlob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly summary = signal<string | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void {
    const i = e.target as HTMLInputElement;
    if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); }
    i.value = '';
  }

  onNum(t: { set(v: number): void }, e: Event): void {
    const v = Number((e.target as HTMLInputElement).value);
    if (Number.isFinite(v)) t.set(v);
  }

  onStr(t: { set(v: never): void }, e: Event): void {
    t.set((e.target as HTMLSelectElement).value as never);
  }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await stripAudioSilence(f, this.thresholdDb());
      this.revokePreview();
      this.outputBlob.set(res.blob);
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.summary.set(res.summary);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al procesar el audio.');
    } finally {
      this.busy.set(false);
    }
  }

  download(): void {
    const f = this.sourceFile();
    const b = this.outputBlob();
    if (f && b) triggerBlobDownload(b, `${f.name.replace(/\.[^.]+$/, '')}-no-silence.wav`);
  }

  private revokePreview(): void {
    const u = this.previewUrl();
    if (u) URL.revokeObjectURL(u);
  }

  ngOnDestroy(): void { this.revokePreview(); }
}
