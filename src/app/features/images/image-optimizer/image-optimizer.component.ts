import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_OPTIMIZER_DEFINITION } from './image-optimizer.definition';
import {
  WEBP_OPTIMIZER_PRESETS,
  WebpOptimizeResult,
  WebpPreset,
  optimizeToWebp,
} from './image-optimizer.logic';

@Component({
  selector: 'fx-feat-image-optimizer',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-optimizer.component.html',
  styleUrl: './image-optimizer.component.scss',
})
export class ImageOptimizerComponent implements OnDestroy {
  readonly definition = IMAGE_OPTIMIZER_DEFINITION;
  readonly presets = WEBP_OPTIMIZER_PRESETS;

  readonly selectedPreset = signal<WebpPreset>(WEBP_OPTIMIZER_PRESETS[0]);
  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly result = signal<WebpOptimizeResult | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceFile.set(file);
    input.value = '';
    await this.runOptimization();
  }

  async selectPreset(preset: WebpPreset): Promise<void> {
    this.selectedPreset.set(preset);
    if (this.sourceFile()) {
      await this.runOptimization();
    }
  }

  async runOptimization(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await optimizeToWebp(file, this.selectedPreset());
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.result.set(res);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo optimizar la imagen.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadWebp(): void {
    const res = this.result();
    const file = this.sourceFile();
    if (!res || !file) return;
    triggerBlobDownload(res.blob, replaceExtension(file.name, 'webp'));
  }

  formatKb(bytes: number): string {
    return bytes >= 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${bytes} B`;
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.result.set(null);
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
