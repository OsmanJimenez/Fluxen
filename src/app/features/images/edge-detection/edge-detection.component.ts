import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { EDGE_DETECTION_DEFINITION } from './edge-detection.definition';

@Component({
  selector: 'fx-feat-edge-detection',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class EdgeDetectionComponent {
  readonly definition = EDGE_DETECTION_DEFINITION;
}
