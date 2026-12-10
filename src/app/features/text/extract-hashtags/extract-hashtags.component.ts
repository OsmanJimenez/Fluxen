import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { EXTRACT_HASHTAGS_DEFINITION } from './extract-hashtags.definition';

@Component({
  selector: 'fx-feat-extract-hashtags',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ExtractHashtagsComponent {
  readonly definition = EXTRACT_HASHTAGS_DEFINITION;
}
