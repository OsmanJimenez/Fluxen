import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MockupStudioShellComponent } from '../../../shared/shells/mockup-studio-shell.component';
import { MACOS_WINDOW_FRAME_DEFINITION } from './macos-window-frame.definition';

@Component({
  selector: 'fx-feat-macos-window-frame',
  standalone: true,
  imports: [FeaturePageShellComponent, MockupStudioShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './macos-window-frame.component.html',
  styleUrl: './macos-window-frame.component.scss',
})
export class MacosWindowFrameComponent {
  readonly definition = MACOS_WINDOW_FRAME_DEFINITION;
}
