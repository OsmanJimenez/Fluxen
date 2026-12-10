import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { PROFILE_PICTURE_MAKER_DEFINITION } from './profile-picture-maker.definition';

@Component({
  selector: 'fx-feat-profile-picture-maker',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ProfilePictureMakerComponent {
  readonly definition = PROFILE_PICTURE_MAKER_DEFINITION;
}
