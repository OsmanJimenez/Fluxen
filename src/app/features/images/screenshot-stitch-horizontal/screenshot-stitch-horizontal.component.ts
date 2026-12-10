import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SCREENSHOT_STITCH_HORIZONTAL_DEFINITION } from './screenshot-stitch-horizontal.definition';
import { stitchHorizontal } from './screenshot-stitch-horizontal.logic';

@Component({
  selector: 'fx-feat-screenshot-stitch-horizontal',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './screenshot-stitch-horizontal.component.html',
  styleUrl: './screenshot-stitch-horizontal.component.scss',
})
export class ScreenshotStitchHorizontalComponent implements OnDestroy {
  readonly definition = SCREENSHOT_STITCH_HORIZONTAL_DEFINITION;

  readonly files = signal<File[]>([]);
  readonly gapPx = signal(8);
  readonly bgColor = signal('#ffffff');
  readonly align = signal<'start' | 'center' | 'end'>('center');
  readonly format = signal<CanvasOutputFormat>('png');

  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly outDims = signal<{ width: number; height: number } | null>(null);
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const added = Array.from(input.files ?? []);
    if (added.length > 0) this.files.set([...this.files(), ...added]);
    input.value = '';
  }

  move(idx: number, delta: number): void {
    const list = [...this.files()];
    const next = idx + delta;
    if (next < 0 || next >= list.length) return;
    [list[idx], list[next]] = [list[next], list[idx]];
    this.files.set(list);
  }

  remove(idx: number): void {
    this.files.set(this.files().filter((_, i) => i !== idx));
  }

  async run(): Promise<void> {
    this.errorMessage.set(null);
    try {
      const res = await stitchHorizontal(this.files(), this.gapPx(), this.bgColor(), this.align(), this.format());
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.outputBlob.set(res.blob);
      this.outDims.set({ width: res.width, height: res.height });
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al unir horizontalmente.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    if (!blob) return;
    triggerBlobDownload(blob, `stitched-horizontal.${this.format()}`);
  }

  clear(): void {
    this.revokeUrl();
    this.files.set([]);
    this.outputBlob.set(null);
    this.outDims.set(null);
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
