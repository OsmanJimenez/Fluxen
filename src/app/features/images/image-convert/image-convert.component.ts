import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_CONVERT_DEFINITION } from './image-convert.definition';

@Component({
  selector: 'fx-feat-image-convert',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageConvertComponent {
  readonly definition = IMAGE_CONVERT_DEFINITION;
}
