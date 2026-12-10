import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_TRIM_DEFINITION } from './video-trim.definition';

@Component({
  selector: 'fx-feat-video-trim',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoTrimComponent {
  readonly definition = VIDEO_TRIM_DEFINITION;
}
