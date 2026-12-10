import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CIRCLE_CROP_DEFINITION } from './circle-crop.definition';
import { renderCircleCrop } from './circle-crop.logic';

@Component({
  selector: 'fx-feat-circle-crop',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './circle-crop.component.html',
  styleUrl: './circle-crop.component.scss',
})
export class CircleCropComponent implements OnDestroy {
  readonly definition = CIRCLE_CROP_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly outputSize = signal(512);
  readonly zoom = signal(1);
  readonly offsetX = signal(0);
  readonly offsetY = signal(0);
  readonly ringWidthPx = signal(0);
  readonly ringColor = signal('#2563eb');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceFile.set(file);
    this.zoom.set(1);
    this.offsetX.set(0);
    this.offsetY.set(0);
    input.value = '';
    await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const blob = await renderCircleCrop(file, {
        outputSize: this.outputSize(),
        zoom: this.zoom(),
        offsetXPct: this.offsetX(),
        offsetYPct: this.offsetY(),
        ringWidthPx: this.ringWidthPx(),
        ringColor: this.ringColor(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(blob));
      this.outputBlob.set(blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al recortar en círculo.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadAvatar(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, 'avatar.png'));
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
