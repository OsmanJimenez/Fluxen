import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_NOISE_GENERATOR_DEFINITION } from './css-noise-generator.definition';
import { NoiseType, buildNoiseOutput } from './css-noise-generator.logic';

@Component({
  selector: 'fx-feat-css-noise-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './css-noise-generator.component.html',
  styleUrl: './css-noise-generator.component.scss',
})
export class CssNoiseGeneratorComponent {
  readonly definition = CSS_NOISE_GENERATOR_DEFINITION;

  readonly type = signal<NoiseType>('fractalNoise');
  readonly baseFrequency = signal(0.8);
  readonly numOctaves = signal(3);
  readonly opacity = signal(0.32);
  readonly tileSizePx = signal(200);
  readonly backgroundHex = signal('#1e293b');
  readonly stitchTiles = signal(true);

  readonly output = computed(() =>
    buildNoiseOutput({
      type: this.type(),
      baseFrequency: this.baseFrequency(),
      numOctaves: this.numOctaves(),
      opacity: this.opacity(),
      tileSizePx: this.tileSizePx(),
      backgroundHex: this.backgroundHex(),
      stitchTiles: this.stitchTiles(),
    }),
  );

  readonly backgroundImageCss = computed(() => `url("${this.output().dataUrl}")`);
}
