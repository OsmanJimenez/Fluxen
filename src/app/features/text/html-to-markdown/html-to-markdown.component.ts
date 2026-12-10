import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_TO_MARKDOWN_DEFINITION } from './html-to-markdown.definition';
import { convertHtmlToMarkdown } from './html-to-markdown.logic';

@Component({
  selector: 'fx-feat-html-to-markdown',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './html-to-markdown.component.html',
  styleUrl: './html-to-markdown.component.scss',
})
export class HtmlToMarkdownComponent {
  readonly definition = HTML_TO_MARKDOWN_DEFINITION;
  readonly input = signal("<h1>Guía</h1><p>Texto en <strong>negrita</strong> y <em>cursiva</em> con <a href=\"https://fluxen.app\">enlace</a>.</p><ul><li>Uno</li><li>Dos</li></ul>");
  readonly output = computed(() => convertHtmlToMarkdown(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
