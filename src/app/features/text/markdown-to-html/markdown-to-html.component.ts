import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_TO_HTML_DEFINITION } from './markdown-to-html.definition';
import { convertMarkdownToCleanHtml } from './markdown-to-html.logic';

@Component({
  selector: 'fx-feat-markdown-to-html',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-to-html.component.html',
  styleUrl: './markdown-to-html.component.scss',
})
export class MarkdownToHtmlComponent {
  readonly definition = MARKDOWN_TO_HTML_DEFINITION;
  readonly input = signal("# Fluxen\n\nTexto con **negrita**, *cursiva*, `código` y [enlace](https://fluxen.app).\n\n- Elemento 1\n- Elemento 2");
  readonly output = computed(() => convertMarkdownToCleanHtml(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
