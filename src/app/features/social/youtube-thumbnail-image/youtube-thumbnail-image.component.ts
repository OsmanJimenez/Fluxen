import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { YOUTUBE_THUMBNAIL_IMAGE_DEFINITION } from './youtube-thumbnail-image.definition';
import { PRESETS } from './youtube-thumbnail-image.logic';

@Component({
  selector: 'fx-feat-youtube-thumbnail-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './youtube-thumbnail-image.component.html',
  styleUrl: './youtube-thumbnail-image.component.scss',
})
export class YoutubeThumbnailImageComponent {
  readonly definition = YOUTUBE_THUMBNAIL_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
