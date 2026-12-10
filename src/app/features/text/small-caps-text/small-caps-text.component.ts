import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { SMALL_CAPS_TEXT_DEFINITION } from './small-caps-text.definition';

@Component({
  selector: 'fx-feat-small-caps-text',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class SmallCapsTextComponent {
  readonly definition = SMALL_CAPS_TEXT_DEFINITION;
}
