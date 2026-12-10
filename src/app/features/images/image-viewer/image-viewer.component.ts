import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_VIEWER_DEFINITION } from './image-viewer.definition';

@Component({
  selector: 'fx-feat-image-viewer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageViewerComponent {
  readonly definition = IMAGE_VIEWER_DEFINITION;
}
