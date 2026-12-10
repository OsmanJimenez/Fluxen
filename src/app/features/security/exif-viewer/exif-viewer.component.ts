import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXIF_VIEWER_DEFINITION } from './exif-viewer.definition';
import { ExifInspectionResult, inspectExifFile } from './exif-viewer.logic';

@Component({
  selector: 'fx-feat-exif-viewer',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './exif-viewer.component.html',
  styleUrl: './exif-viewer.component.scss',
})
export class ExifViewerComponent {
  readonly definition = EXIF_VIEWER_DEFINITION;

  readonly result = signal<ExifInspectionResult | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      this.result.set(await inspectExifFile(file));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo analizar la imagen.');
    } finally {
      input.value = '';
    }
  }

  downloadJson(): void {
    const current = this.result();
    if (!current) return;
    const blob = new Blob([current.jsonExport], { type: 'application/json' });
    triggerBlobDownload(blob, `${current.report.fileName}-exif.json`);
  }

  clear(): void {
    this.result.set(null);
    this.errorMessage.set(null);
  }
}
