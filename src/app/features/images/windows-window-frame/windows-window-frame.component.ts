import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MockupStudioShellComponent } from '../../../shared/shells/mockup-studio-shell.component';
import { WINDOWS_WINDOW_FRAME_DEFINITION } from './windows-window-frame.definition';

@Component({
  selector: 'fx-feat-windows-window-frame',
  standalone: true,
  imports: [FeaturePageShellComponent, MockupStudioShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './windows-window-frame.component.html',
  styleUrl: './windows-window-frame.component.scss',
})
export class WindowsWindowFrameComponent {
  readonly definition = WINDOWS_WINDOW_FRAME_DEFINITION;
}
