import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_RESIZE_DEFINITION } from './video-resize.definition';

@Component({
  selector: 'fx-feat-video-resize',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoResizeComponent {
  readonly definition = VIDEO_RESIZE_DEFINITION;
}
