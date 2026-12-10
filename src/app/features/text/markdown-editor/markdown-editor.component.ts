import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_EDITOR_DEFINITION } from './markdown-editor.definition';
import { renderSafeMarkdown } from './markdown-editor.logic';

@Component({
  selector: 'fx-feat-markdown-editor',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-editor.component.html',
  styleUrl: './markdown-editor.component.scss',
})
export class MarkdownEditorComponent {
  readonly definition = MARKDOWN_EDITOR_DEFINITION;
  readonly markdown = signal('# Markdown Editor\n\nEscribe **Markdown** aquí con vista previa instantánea y exportación local.\n\n- Privacidad total\n- Código `inline`');
  readonly renderedHtml = computed(() => renderSafeMarkdown(this.markdown()));
  onInput(e: Event): void { this.markdown.set((e.target as HTMLTextAreaElement).value); }
  downloadMd(): void { triggerBlobDownload(new Blob([this.markdown()], { type: 'text/markdown;charset=utf-8' }), 'documento.md'); }
}
