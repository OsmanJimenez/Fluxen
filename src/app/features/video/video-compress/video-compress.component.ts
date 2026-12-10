import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_COMPRESS_DEFINITION } from './video-compress.definition';

@Component({
  selector: 'fx-feat-video-compress',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoCompressComponent {
  readonly definition = VIDEO_COMPRESS_DEFINITION;
}
