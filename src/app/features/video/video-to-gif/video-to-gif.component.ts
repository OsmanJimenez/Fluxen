import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_TO_GIF_DEFINITION } from './video-to-gif.definition';

@Component({
  selector: 'fx-feat-video-to-gif',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoToGifComponent {
  readonly definition = VIDEO_TO_GIF_DEFINITION;
}
