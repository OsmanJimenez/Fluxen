import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_PREVIEW_DEFINITION } from './markdown-preview.definition';
import { renderSafeMarkdown } from './markdown-preview.logic';

@Component({
  selector: 'fx-feat-markdown-preview',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-preview.component.html',
  styleUrl: './markdown-preview.component.scss',
})
export class MarkdownPreviewComponent {
  readonly definition = MARKDOWN_PREVIEW_DEFINITION;
  readonly markdown = signal('# Markdown Preview\n\nEscribe **Markdown** aquí con vista previa instantánea y exportación local.\n\n- Privacidad total\n- Código `inline`');
  readonly renderedHtml = computed(() => renderSafeMarkdown(this.markdown()));
  onInput(e: Event): void { this.markdown.set((e.target as HTMLTextAreaElement).value); }
  downloadMd(): void { triggerBlobDownload(new Blob([this.markdown()], { type: 'text/markdown;charset=utf-8' }), 'documento.md'); }
}
