import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { SOCIAL_IMAGE_MAKER_DEFINITION } from './social-image-maker.definition';
import { PRESETS } from './social-image-maker.logic';

@Component({
  selector: 'fx-feat-social-image-maker',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './social-image-maker.component.html',
  styleUrl: './social-image-maker.component.scss',
})
export class SocialImageMakerComponent {
  readonly definition = SOCIAL_IMAGE_MAKER_DEFINITION;
  readonly presets = PRESETS;
}
