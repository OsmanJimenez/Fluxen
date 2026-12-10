import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_BATES_DEFINITION } from './pdf-bates.definition';
import { applyBatesNumbering, BatesOptions, formatBatesLabel } from './pdf-bates.logic';

@Component({
  selector: 'fx-feat-pdf-bates',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-bates.component.html',
  styleUrl: './pdf-bates.component.scss',
})
export class PdfBatesComponent {
  readonly definition = PDF_BATES_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly prefix = signal('ACME-');
  readonly suffix = signal('');
  readonly startNumber = signal(1);
  readonly digits = signal(6);
  readonly position = signal<BatesOptions['position']>('bottom-right');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly sampleLabel = computed(() =>
    formatBatesLabel(0, {
      prefix: this.prefix(),
      suffix: this.suffix(),
      startNumber: this.startNumber(),
      digits: this.digits(),
      position: this.position(),
    }),
  );

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }
  onPos(e: Event): void { this.position.set((e.target as HTMLSelectElement).value as BatesOptions['position']); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await applyBatesNumbering(f, {
        prefix: this.prefix(),
        suffix: this.suffix(),
        startNumber: this.startNumber(),
        digits: this.digits(),
        position: this.position(),
      });
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-bates.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al aplicar numeración Bates.');
    } finally {
      this.busy.set(false);
    }
  }
}
