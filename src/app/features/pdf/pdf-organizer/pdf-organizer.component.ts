import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_ORGANIZER_DEFINITION } from './pdf-organizer.definition';
import { exportOrganizedPdf, loadOrganizerSlots, OrganizedPageSlot } from './pdf-organizer.logic';

@Component({
  selector: 'fx-feat-pdf-organizer',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-organizer.component.html',
  styleUrl: './pdf-organizer.component.scss',
})
export class PdfOrganizerComponent {
  readonly definition = PDF_ORGANIZER_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly slots = signal<OrganizedPageSlot[]>([]);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.slots.set(await loadOrganizerSlots(f));
      this.sourceFile.set(f);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo cargar el PDF.');
    } finally {
      i.value = '';
    }
  }

  move(idx: number, delta: -1 | 1): void {
    this.slots.update((prev) => {
      const next = [...prev];
      const t = idx + delta;
      if (t < 0 || t >= next.length) return prev;
      [next[idx], next[t]] = [next[t], next[idx]];
      return next;
    });
  }

  rotate(idx: number): void {
    this.slots.update((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, extraRotation: (s.extraRotation + 90) % 360 } : s)),
    );
  }

  duplicate(idx: number): void {
    this.slots.update((prev) => [...prev.slice(0, idx + 1), { ...prev[idx] }, ...prev.slice(idx + 1)]);
  }

  remove(idx: number): void {
    this.slots.update((prev) => prev.filter((_, i) => i !== idx));
  }

  async exportPdf(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await exportOrganizedPdf(f, this.slots());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-organized.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al exportar el PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
