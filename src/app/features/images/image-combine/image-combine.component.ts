import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_COMBINE_DEFINITION } from './image-combine.definition';

@Component({
  selector: 'fx-feat-image-combine',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageCombineComponent {
  readonly definition = IMAGE_COMBINE_DEFINITION;
}
