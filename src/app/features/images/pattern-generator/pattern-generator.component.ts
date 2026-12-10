import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PATTERN_GENERATOR_DEFINITION } from './pattern-generator.definition';
import {
  PatternKind,
  buildPatternSvg,
  renderPatternPng,
} from './pattern-generator.logic';

@Component({
  selector: 'fx-feat-pattern-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pattern-generator.component.html',
  styleUrl: './pattern-generator.component.scss',
})
export class PatternGeneratorComponent {
  readonly definition = PATTERN_GENERATOR_DEFINITION;

  readonly kind = signal<PatternKind>('dots');
  readonly tileSizePx = signal(32);
  readonly strokeWidth = signal(3);
  readonly fgColor = signal('#38bdf8');
  readonly bgColor = signal('#0f172a');

  readonly svgMarkup = computed(() =>
    buildPatternSvg({
      kind: this.kind(),
      tileSizePx: this.tileSizePx(),
      strokeWidth: this.strokeWidth(),
      fgColor: this.fgColor(),
      bgColor: this.bgColor(),
    }),
  );

  readonly previewUrl = computed(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.svgMarkup())}`,
  );

  downloadSvg(): void {
    triggerBlobDownload(
      new Blob([this.svgMarkup()], { type: 'image/svg+xml;charset=utf-8' }),
      `pattern-${this.kind()}.svg`,
    );
  }

  async downloadPng(): Promise<void> {
    const blob = await renderPatternPng({
      kind: this.kind(),
      tileSizePx: this.tileSizePx(),
      strokeWidth: this.strokeWidth(),
      fgColor: this.fgColor(),
      bgColor: this.bgColor(),
    });
    triggerBlobDownload(blob, `pattern-${this.kind()}-1280x720.png`);
  }
}
