import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { MARKDOWN_LINK_EXTRACTOR_DEFINITION } from './markdown-link-extractor.definition';

@Component({
  selector: 'fx-feat-markdown-link-extractor',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class MarkdownLinkExtractorComponent {
  readonly definition = MARKDOWN_LINK_EXTRACTOR_DEFINITION;
}
