import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_FRAMES_DEFINITION } from './video-frames.definition';

@Component({
  selector: 'fx-feat-video-frames',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoFramesComponent {
  readonly definition = VIDEO_FRAMES_DEFINITION;
}
