import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_CONVERT_DEFINITION } from './video-convert.definition';

@Component({
  selector: 'fx-feat-video-convert',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoConvertComponent {
  readonly definition = VIDEO_CONVERT_DEFINITION;
}
