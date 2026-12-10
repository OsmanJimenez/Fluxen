import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { SOCIAL_IMAGE_RESIZER_DEFINITION } from './social-image-resizer.definition';
import { PRESETS } from './social-image-resizer.logic';

@Component({
  selector: 'fx-feat-social-image-resizer',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './social-image-resizer.component.html',
  styleUrl: './social-image-resizer.component.scss',
})
export class SocialImageResizerComponent {
  readonly definition = SOCIAL_IMAGE_RESIZER_DEFINITION;
  readonly presets = PRESETS;
}
