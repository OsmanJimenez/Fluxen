import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_COMPRESS_DEFINITION } from './image-compress.definition';

@Component({
  selector: 'fx-feat-image-compress',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageCompressComponent {
  readonly definition = IMAGE_COMPRESS_DEFINITION;
}
