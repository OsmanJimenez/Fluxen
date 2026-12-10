import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_PIXELATE_DEFINITION } from './image-pixelate.definition';

@Component({
  selector: 'fx-feat-image-pixelate',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImagePixelateComponent {
  readonly definition = IMAGE_PIXELATE_DEFINITION;
}
