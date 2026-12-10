import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BACKGROUND_GENERATOR_DEFINITION } from './background-generator.definition';
import {
  WALLPAPER_PRESETS,
  WallpaperStyle,
  buildWallpaperPreviewCss,
  renderWallpaperBlob,
} from './background-generator.logic';

@Component({
  selector: 'fx-feat-background-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './background-generator.component.html',
  styleUrl: './background-generator.component.scss',
})
export class BackgroundGeneratorComponent {
  readonly definition = BACKGROUND_GENERATOR_DEFINITION;
  readonly presets = WALLPAPER_PRESETS;

  readonly style = signal<WallpaperStyle>('aurora');
  readonly width = signal(1920);
  readonly height = signal(1080);
  readonly colorA = signal('#38bdf8');
  readonly colorB = signal('#818cf8');
  readonly colorC = signal('#0f172a');
  readonly angleDeg = signal(135);
  readonly format = signal<CanvasOutputFormat>('png');

  readonly previewBg = computed(() =>
    buildWallpaperPreviewCss({
      style: this.style(),
      width: this.width(),
      height: this.height(),
      colorA: this.colorA(),
      colorB: this.colorB(),
      colorC: this.colorC(),
      angleDeg: this.angleDeg(),
      grainOpacity: 0,
      format: this.format(),
    }),
  );

  applySize(w: number, h: number): void {
    this.width.set(w);
    this.height.set(h);
  }

  async download(): Promise<void> {
    const blob = await renderWallpaperBlob({
      style: this.style(),
      width: this.width(),
      height: this.height(),
      colorA: this.colorA(),
      colorB: this.colorB(),
      colorC: this.colorC(),
      angleDeg: this.angleDeg(),
      grainOpacity: 0,
      format: this.format(),
    });
    triggerBlobDownload(blob, `wallpaper-${this.style()}-${this.width()}x${this.height()}.${this.format()}`);
  }
}
