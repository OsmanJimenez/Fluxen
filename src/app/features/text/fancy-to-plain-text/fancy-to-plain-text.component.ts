import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { FANCY_TO_PLAIN_TEXT_DEFINITION } from './fancy-to-plain-text.definition';

@Component({
  selector: 'fx-feat-fancy-to-plain-text',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class FancyToPlainTextComponent {
  readonly definition = FANCY_TO_PLAIN_TEXT_DEFINITION;
}
