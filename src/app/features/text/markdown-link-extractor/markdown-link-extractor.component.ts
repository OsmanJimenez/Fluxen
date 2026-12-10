import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_LINK_EXTRACTOR_DEFINITION } from './markdown-link-extractor.definition';
import { extractMarkdownLinks } from './markdown-link-extractor.logic';

@Component({
  selector: 'fx-feat-markdown-link-extractor',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-link-extractor.component.html',
  styleUrl: './markdown-link-extractor.component.scss',
})
export class MarkdownLinkExtractorComponent {
  readonly definition = MARKDOWN_LINK_EXTRACTOR_DEFINITION;
  readonly input = signal("Ver [Fluxen](https://osmanjimenez.github.io/Fluxen/) y ![Logo](https://fluxen.app/logo.png).");
  readonly output = computed(() => extractMarkdownLinks(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
