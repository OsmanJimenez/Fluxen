import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { X_POST_IMAGE_DEFINITION } from './x-post-image.definition';
import { PRESETS } from './x-post-image.logic';

@Component({
  selector: 'fx-feat-x-post-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './x-post-image.component.html',
  styleUrl: './x-post-image.component.scss',
})
export class XPostImageComponent {
  readonly definition = X_POST_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
