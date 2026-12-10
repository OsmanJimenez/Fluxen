import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_CROP_DEFINITION } from './video-crop.definition';

@Component({
  selector: 'fx-feat-video-crop',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoCropComponent {
  readonly definition = VIDEO_CROP_DEFINITION;
}
