import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_FORMATTER_DEFINITION } from './markdown-formatter.definition';
import { formatMarkdownConsistent } from './markdown-formatter.logic';

@Component({
  selector: 'fx-feat-markdown-formatter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-formatter.component.html',
  styleUrl: './markdown-formatter.component.scss',
})
export class MarkdownFormatterComponent {
  readonly definition = MARKDOWN_FORMATTER_DEFINITION;
  readonly input = signal("#Título sin espacio\n*  viñeta uno\n+   viñeta dos\n\n\n\nPárrafo final   ");
  readonly output = computed(() => formatMarkdownConsistent(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
