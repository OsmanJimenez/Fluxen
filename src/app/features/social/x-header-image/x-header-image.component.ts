import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SocialCanvasStudioComponent } from '../../../shared/shells/social-canvas-studio.component';
import { X_HEADER_IMAGE_DEFINITION } from './x-header-image.definition';
import { PRESETS } from './x-header-image.logic';

@Component({
  selector: 'fx-feat-x-header-image',
  standalone: true,
  imports: [FeaturePageShellComponent, SocialCanvasStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './x-header-image.component.html',
  styleUrl: './x-header-image.component.scss',
})
export class XHeaderImageComponent {
  readonly definition = X_HEADER_IMAGE_DEFINITION;
  readonly presets = PRESETS;
}
