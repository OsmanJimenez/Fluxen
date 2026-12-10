import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_DIMENSIONS_DEFINITION } from './image-dimensions.definition';

@Component({
  selector: 'fx-feat-image-dimensions',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageDimensionsComponent {
  readonly definition = IMAGE_DIMENSIONS_DEFINITION;
}
