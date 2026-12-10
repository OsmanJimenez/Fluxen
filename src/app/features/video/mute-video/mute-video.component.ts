import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { MUTE_VIDEO_DEFINITION } from './mute-video.definition';

@Component({
  selector: 'fx-feat-mute-video',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class MuteVideoComponent {
  readonly definition = MUTE_VIDEO_DEFINITION;
}
