import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { PROFILE_PICTURE_MAKER_DEFINITION } from './profile-picture-maker.definition';
import { PRESETS } from './profile-picture-maker.logic';

@Component({
  selector: 'fx-feat-profile-picture-maker',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-picture-maker.component.html',
  styleUrl: './profile-picture-maker.component.scss',
})
export class ProfilePictureMakerComponent {
  readonly definition = PROFILE_PICTURE_MAKER_DEFINITION;
  readonly presets = PRESETS;
}
