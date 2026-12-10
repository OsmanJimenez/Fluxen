import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { INSTAGRAM_STORY_IMAGE_DEFINITION } from './instagram-story-image.definition';
import { PRESETS } from './instagram-story-image.logic';

@Component({
  selector: 'fx-feat-instagram-story-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './instagram-story-image.component.html',
  styleUrl: './instagram-story-image.component.scss',
})
export class InstagramStoryImageComponent {
  readonly definition = INSTAGRAM_STORY_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
