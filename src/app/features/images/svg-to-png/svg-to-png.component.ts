import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SVG_TO_PNG_DEFINITION } from './svg-to-png.definition';
import {
  DEFAULT_RASTER_SVG,
  parseSvgIntrinsicSize,
  rasterizeSvgToPng,
} from './svg-to-png.logic';

@Component({
  selector: 'fx-feat-svg-to-png',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './svg-to-png.component.html',
  styleUrl: './svg-to-png.component.scss',
})
export class SvgToPngComponent implements OnDestroy {
  readonly definition = SVG_TO_PNG_DEFINITION;

  readonly svgCode = signal(DEFAULT_RASTER_SVG);
  readonly fileName = signal('vector.svg');
  readonly scale = signal(2);
  readonly transparentBg = signal(true);
  readonly bgColor = signal('#ffffff');
  readonly pngUrl = signal<string | null>(null);
  readonly pngBlob = signal<Blob | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly intrinsicState = computed(() => {
    try {
      return { size: parseSvgIntrinsicSize(this.svgCode()), error: null };
    } catch (err) {
      return { size: null, error: err instanceof Error ? err.message : 'SVG inválido.' };
    }
  });

  readonly outputWidth = computed(() =>
    Math.round((this.intrinsicState().size?.width ?? 512) * this.scale()),
  );
  readonly outputHeight = computed(() =>
    Math.round((this.intrinsicState().size?.height ?? 512) * this.scale()),
  );

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.fileName.set(file.name);
    this.svgCode.set(await file.text());
    input.value = '';
    await this.convert();
  }

  async convert(): Promise<void> {
    if (this.intrinsicState().error) {
      this.errorMessage.set(this.intrinsicState().error);
      return;
    }
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const blob = await rasterizeSvgToPng(
        this.svgCode(),
        this.outputWidth(),
        this.outputHeight(),
        this.transparentBg() ? null : this.bgColor(),
      );
      this.revokeUrl();
      this.pngUrl.set(URL.createObjectURL(blob));
      this.pngBlob.set(blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al rasterizar SVG.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadPng(): void {
    const blob = this.pngBlob();
    if (!blob) return;
    triggerBlobDownload(blob, replaceExtension(this.fileName(), 'png'));
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.pngUrl()) {
      URL.revokeObjectURL(this.pngUrl()!);
      this.pngUrl.set(null);
    }
  }
}
