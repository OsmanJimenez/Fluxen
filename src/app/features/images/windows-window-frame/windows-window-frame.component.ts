import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { WINDOWS_WINDOW_FRAME_DEFINITION } from './windows-window-frame.definition';

@Component({
  selector: 'fx-feat-windows-window-frame',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class WindowsWindowFrameComponent {
  readonly definition = WINDOWS_WINDOW_FRAME_DEFINITION;
}
