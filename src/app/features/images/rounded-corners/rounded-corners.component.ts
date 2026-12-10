import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ROUNDED_CORNERS_DEFINITION } from './rounded-corners.definition';
import { applyRoundedCorners } from './rounded-corners.logic';

@Component({
  selector: 'fx-feat-rounded-corners',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './rounded-corners.component.html',
  styleUrl: './rounded-corners.component.scss',
})
export class RoundedCornersComponent implements OnDestroy {
  readonly definition = ROUNDED_CORNERS_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly radiusPercent = signal(16);
  readonly borderWidthPx = signal(0);
  readonly borderColor = signal('#0f172a');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceFile.set(file);
    input.value = '';
    await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await applyRoundedCorners(file, {
        radiusPercent: this.radiusPercent(),
        borderWidthPx: this.borderWidthPx(),
        borderColor: this.borderColor(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.outputBlob.set(res.blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudieron redondear las esquinas.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadPng(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, 'png'));
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.outputBlob.set(null);
    this.errorMessage.set(null);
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
