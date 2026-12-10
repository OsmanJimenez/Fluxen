import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { INSTAGRAM_POST_IMAGE_DEFINITION } from './instagram-post-image.definition';
import { PRESETS } from './instagram-post-image.logic';

@Component({
  selector: 'fx-feat-instagram-post-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './instagram-post-image.component.html',
  styleUrl: './instagram-post-image.component.scss',
})
export class InstagramPostImageComponent {
  readonly definition = INSTAGRAM_POST_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
