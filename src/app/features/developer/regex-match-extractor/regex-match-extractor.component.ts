import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { REGEX_MATCH_EXTRACTOR_DEFINITION } from './regex-match-extractor.definition';

@Component({
  selector: 'fx-feat-regex-match-extractor',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class RegexMatchExtractorComponent {
  readonly definition = REGEX_MATCH_EXTRACTOR_DEFINITION;
}
