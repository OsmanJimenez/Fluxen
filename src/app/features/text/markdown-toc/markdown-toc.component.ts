import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_TOC_DEFINITION } from './markdown-toc.definition';
import { generateMarkdownToc } from './markdown-toc.logic';

@Component({
  selector: 'fx-feat-markdown-toc',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-toc.component.html',
  styleUrl: './markdown-toc.component.scss',
})
export class MarkdownTocComponent {
  readonly definition = MARKDOWN_TOC_DEFINITION;
  readonly input = signal("# Guía de Fluxen\n## Instalación\n### Requisitos\n## Uso Offline");
  readonly output = computed(() => generateMarkdownToc(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
