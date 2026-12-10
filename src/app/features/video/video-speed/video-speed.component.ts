import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_SPEED_DEFINITION } from './video-speed.definition';

@Component({
  selector: 'fx-feat-video-speed',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoSpeedComponent {
  readonly definition = VIDEO_SPEED_DEFINITION;
}
