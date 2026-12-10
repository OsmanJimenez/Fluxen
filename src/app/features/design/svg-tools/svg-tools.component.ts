import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SVG_TOOLS_DEFINITION } from './svg-tools.definition';
import {
  SAMPLE_SVG,
  ViewerBackdrop,
  extractSvgMeta,
} from './svg-tools.logic';

@Component({
  selector: 'fx-feat-svg-tools',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './svg-tools.component.html',
  styleUrl: './svg-tools.component.scss',
})
export class SvgToolsComponent {
  readonly definition = SVG_TOOLS_DEFINITION;

  readonly svgCode = signal(SAMPLE_SVG);
  readonly zoomPct = signal(100);
  readonly backdrop = signal<ViewerBackdrop>('checker');
  readonly fileName = signal('vector.svg');

  readonly metaState = computed(() => {
    try {
      return { data: extractSvgMeta(this.svgCode()), error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'SVG inválido.' };
    }
  });

  readonly meta = computed(() => this.metaState().data);
  readonly errorMessage = computed(() => this.metaState().error);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.fileName.set(file.name);
    this.svgCode.set(await file.text());
    input.value = '';
  }

  downloadSvg(): void {
    const blob = new Blob([this.svgCode()], { type: 'image/svg+xml;charset=utf-8' });
    triggerBlobDownload(blob, this.fileName().endsWith('.svg') ? this.fileName() : `${this.fileName()}.svg`);
  }
}
