import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { LINKEDIN_POST_IMAGE_DEFINITION } from './linkedin-post-image.definition';
import { PRESETS } from './linkedin-post-image.logic';

@Component({
  selector: 'fx-feat-linkedin-post-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './linkedin-post-image.component.html',
  styleUrl: './linkedin-post-image.component.scss',
})
export class LinkedinPostImageComponent {
  readonly definition = LINKEDIN_POST_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
