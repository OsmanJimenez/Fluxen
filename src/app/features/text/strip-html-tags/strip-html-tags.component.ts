import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { STRIP_HTML_TAGS_DEFINITION } from './strip-html-tags.definition';
import { stripHtmlToPlainText } from './strip-html-tags.logic';

@Component({
  selector: 'fx-feat-strip-html-tags',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './strip-html-tags.component.html',
  styleUrl: './strip-html-tags.component.scss',
})
export class StripHtmlTagsComponent {
  readonly definition = STRIP_HTML_TAGS_DEFINITION;
  readonly input = signal("<article><h1>Título</h1><p>Texto con <strong>negrita</strong> &amp; <a href=\"#\">enlace</a>.</p></article>");
  readonly output = computed(() => stripHtmlToPlainText(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
