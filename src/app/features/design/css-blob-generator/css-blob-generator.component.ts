import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_BLOB_GENERATOR_DEFINITION } from './css-blob-generator.definition';
import { buildBlobCss, generateBlobShape } from './css-blob-generator.logic';

@Component({
  selector: 'fx-feat-css-blob-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './css-blob-generator.component.html',
  styleUrl: './css-blob-generator.component.scss',
})
export class CssBlobGeneratorComponent {
  readonly definition = CSS_BLOB_GENERATOR_DEFINITION;

  readonly seed = signal(42);
  readonly irregularity = signal(48);
  readonly sizePx = signal(240);
  readonly colorStart = signal('#2563eb');
  readonly colorEnd = signal('#06b6d4');
  readonly useGradient = signal(true);

  readonly blob = computed(() => generateBlobShape(this.seed(), this.irregularity()));

  readonly backgroundStyle = computed(() =>
    this.useGradient()
      ? `linear-gradient(135deg, ${this.colorStart()}, ${this.colorEnd()})`
      : this.colorStart(),
  );

  readonly cssCode = computed(() =>
    buildBlobCss({
      borderRadius: this.blob().borderRadius,
      sizePx: this.sizePx(),
      colorStart: this.colorStart(),
      colorEnd: this.colorEnd(),
      useGradient: this.useGradient(),
    }),
  );

  randomize(): void {
    this.seed.set(Math.floor(Math.random() * 100000) + 1);
  }
}
