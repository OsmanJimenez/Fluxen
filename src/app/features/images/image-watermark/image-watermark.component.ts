import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_WATERMARK_DEFINITION } from './image-watermark.definition';

@Component({
  selector: 'fx-feat-image-watermark',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageWatermarkComponent {
  readonly definition = IMAGE_WATERMARK_DEFINITION;
}
