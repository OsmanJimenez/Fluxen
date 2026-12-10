import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_THUMBNAILS_DEFINITION } from './video-thumbnails.definition';

@Component({
  selector: 'fx-feat-video-thumbnails',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoThumbnailsComponent {
  readonly definition = VIDEO_THUMBNAILS_DEFINITION;
}
