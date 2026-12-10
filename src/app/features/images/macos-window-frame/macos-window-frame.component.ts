import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { MACOS_WINDOW_FRAME_DEFINITION } from './macos-window-frame.definition';

@Component({
  selector: 'fx-feat-macos-window-frame',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class MacosWindowFrameComponent {
  readonly definition = MACOS_WINDOW_FRAME_DEFINITION;
}
