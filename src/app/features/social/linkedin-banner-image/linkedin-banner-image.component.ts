import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { LINKEDIN_BANNER_IMAGE_DEFINITION } from './linkedin-banner-image.definition';
import { PRESETS } from './linkedin-banner-image.logic';

@Component({
  selector: 'fx-feat-linkedin-banner-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './linkedin-banner-image.component.html',
  styleUrl: './linkedin-banner-image.component.scss',
})
export class LinkedinBannerImageComponent {
  readonly definition = LINKEDIN_BANNER_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
