import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_ROTATE_DEFINITION } from './video-rotate.definition';

@Component({
  selector: 'fx-feat-video-rotate',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoRotateComponent {
  readonly definition = VIDEO_ROTATE_DEFINITION;
}
