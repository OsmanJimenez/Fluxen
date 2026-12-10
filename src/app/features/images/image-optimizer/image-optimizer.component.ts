import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_OPTIMIZER_DEFINITION } from './image-optimizer.definition';

@Component({
  selector: 'fx-feat-image-optimizer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageOptimizerComponent {
  readonly definition = IMAGE_OPTIMIZER_DEFINITION;
}
