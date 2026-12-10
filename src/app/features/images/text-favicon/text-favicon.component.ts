import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_FAVICON_DEFINITION } from './text-favicon.definition';
import {
  FaviconShape,
  buildTextFaviconSvg,
  renderTextFaviconIco,
  renderTextFaviconPng,
} from './text-favicon.logic';

@Component({
  selector: 'fx-feat-text-favicon',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-favicon.component.html',
  styleUrl: './text-favicon.component.scss',
})
export class TextFaviconComponent {
  readonly definition = TEXT_FAVICON_DEFINITION;

  readonly glyph = signal('⚡');
  readonly bgColor = signal('#2563eb');
  readonly textColor = signal('#ffffff');
  readonly shape = signal<FaviconShape>('rounded');
  readonly fontSizePct = signal(58);

  readonly svgCode = computed(() =>
    buildTextFaviconSvg({
      glyph: this.glyph(),
      bgColor: this.bgColor(),
      textColor: this.textColor(),
      shape: this.shape(),
      fontSizePct: this.fontSizePct(),
    }),
  );

  readonly previewUrl = computed(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.svgCode())}`,
  );

  readonly htmlLinkTag = computed(
    () => `<link rel="icon" href="${this.previewUrl()}">`,
  );

  downloadSvg(): void {
    triggerBlobDownload(
      new Blob([this.svgCode()], { type: 'image/svg+xml;charset=utf-8' }),
      'favicon.svg',
    );
  }

  async downloadPng(): Promise<void> {
    const blob = await renderTextFaviconPng({
      glyph: this.glyph(),
      bgColor: this.bgColor(),
      textColor: this.textColor(),
      shape: this.shape(),
      fontSizePct: this.fontSizePct(),
    });
    triggerBlobDownload(blob, 'favicon-512.png');
  }

  async downloadIco(): Promise<void> {
    const blob = await renderTextFaviconIco({
      glyph: this.glyph(),
      bgColor: this.bgColor(),
      textColor: this.textColor(),
      shape: this.shape(),
      fontSizePct: this.fontSizePct(),
    });
    triggerBlobDownload(blob, 'favicon.ico');
  }
}
