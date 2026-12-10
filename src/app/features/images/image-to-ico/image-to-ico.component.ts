import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_TO_ICO_DEFINITION } from './image-to-ico.definition';
import { STANDARD_ICO_SIZES, convertImageToIco } from './image-to-ico.logic';

@Component({
  selector: 'fx-feat-image-to-ico',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-to-ico.component.html',
  styleUrl: './image-to-ico.component.scss',
})
export class ImageToIcoComponent implements OnDestroy {
  readonly definition = IMAGE_TO_ICO_DEFINITION;
  readonly allSizes = STANDARD_ICO_SIZES;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly selectedSizes = signal<number[]>([16, 32, 48, 64, 128, 256]);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    this.errorMessage.set(null);
    input.value = '';
  }

  toggleSize(size: number): void {
    const cur = this.selectedSizes();
    if (cur.includes(size)) {
      if (cur.length <= 1) return;
      this.selectedSizes.set(cur.filter((s) => s !== size));
    } else {
      this.selectedSizes.set([...cur, size].sort((a, b) => a - b));
    }
  }

  async generateIco(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const blob = await convertImageToIco(file, this.selectedSizes());
      triggerBlobDownload(blob, replaceExtension(file.name, 'ico'));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el archivo .ico.');
    } finally {
      this.busy.set(false);
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
      this.previewUrl.set(null);
    }
  }
}
