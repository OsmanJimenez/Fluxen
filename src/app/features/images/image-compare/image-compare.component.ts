import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_COMPARE_DEFINITION } from './image-compare.definition';

@Component({
  selector: 'fx-feat-image-compare',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageCompareComponent {
  readonly definition = IMAGE_COMPARE_DEFINITION;
}
