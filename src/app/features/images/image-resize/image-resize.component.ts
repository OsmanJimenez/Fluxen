import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_RESIZE_DEFINITION } from './image-resize.definition';

@Component({
  selector: 'fx-feat-image-resize',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageResizeComponent {
  readonly definition = IMAGE_RESIZE_DEFINITION;
}
