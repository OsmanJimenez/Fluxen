import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { CSS_SHADOW_DEFINITION } from './css-shadow.definition';

@Component({
  selector: 'fx-feat-css-shadow',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class CssShadowComponent {
  readonly definition = CSS_SHADOW_DEFINITION;
}
