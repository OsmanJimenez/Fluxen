import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { YOUTUBE_BANNER_IMAGE_DEFINITION } from './youtube-banner-image.definition';
import { PRESETS } from './youtube-banner-image.logic';

@Component({
  selector: 'fx-feat-youtube-banner-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './youtube-banner-image.component.html',
  styleUrl: './youtube-banner-image.component.scss',
})
export class YoutubeBannerImageComponent {
  readonly definition = YOUTUBE_BANNER_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
