import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { SOCIAL_IMAGE_RESIZER_DEFINITION } from './social-image-resizer.definition';

@Component({
  selector: 'fx-feat-social-image-resizer',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class SocialImageResizerComponent {
  readonly definition = SOCIAL_IMAGE_RESIZER_DEFINITION;
}
