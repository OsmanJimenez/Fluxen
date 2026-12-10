import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { MockupFrameKind } from '../../../infrastructure/images/mockup-canvas';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MockupStudioShellComponent } from '../../../shared/shells/mockup-studio-shell.component';
import { SCREENSHOT_STUDIO_DEFINITION } from './screenshot-studio.definition';
import { STUDIO_FRAME_MODES } from './screenshot-studio.logic';

@Component({
  selector: 'fx-feat-screenshot-studio',
  standalone: true,
  imports: [AtralumeButton, FeaturePageShellComponent, MockupStudioShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './screenshot-studio.component.html',
  styleUrl: './screenshot-studio.component.scss',
})
export class ScreenshotStudioComponent {
  readonly definition = SCREENSHOT_STUDIO_DEFINITION;
  readonly modes = STUDIO_FRAME_MODES;
  readonly selectedKind = signal<MockupFrameKind>('macos');
}
