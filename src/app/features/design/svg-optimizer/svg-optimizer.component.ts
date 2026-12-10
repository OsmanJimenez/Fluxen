import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SVG_OPTIMIZER_DEFINITION } from './svg-optimizer.definition';
import { SAMPLE_DIRTY_SVG, optimizeSvg } from './svg-optimizer.logic';

@Component({
  selector: 'fx-feat-svg-optimizer',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './svg-optimizer.component.html',
  styleUrl: './svg-optimizer.component.scss',
})
export class SvgOptimizerComponent {
  readonly definition = SVG_OPTIMIZER_DEFINITION;

  readonly sourceSvg = signal(SAMPLE_DIRTY_SVG);
  readonly fileName = signal('optimized.svg');

  readonly stripComments = signal(true);
  readonly stripXmlProlog = signal(true);
  readonly stripMetadata = signal(true);
  readonly stripEditorAttrs = signal(true);
  readonly roundDecimals = signal(true);
  readonly decimalPlaces = signal(2);
  readonly collapseWhitespace = signal(true);

  readonly resultState = computed(() => {
    try {
      const res = optimizeSvg(this.sourceSvg(), {
        stripComments: this.stripComments(),
        stripXmlProlog: this.stripXmlProlog(),
        stripMetadata: this.stripMetadata(),
        stripEditorAttrs: this.stripEditorAttrs(),
        roundDecimals: this.roundDecimals(),
        decimalPlaces: this.decimalPlaces(),
        collapseWhitespace: this.collapseWhitespace(),
      });
      return { data: res, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'SVG inválido.' };
    }
  });

  readonly result = computed(() => this.resultState().data);
  readonly errorMessage = computed(() => this.resultState().error);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.fileName.set(file.name.replace(/\.svg$/i, '.min.svg'));
    this.sourceSvg.set(await file.text());
    input.value = '';
  }

  downloadOptimized(): void {
    const res = this.result();
    if (!res) return;
    const blob = new Blob([res.optimized], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, this.fileName());
  }
}
