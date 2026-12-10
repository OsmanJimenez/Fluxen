import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SEPIA_FILTER_DEFINITION } from './sepia-filter.definition';

@Component({
  selector: 'fx-feat-sepia-filter',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class SepiaFilterComponent {
  readonly definition = SEPIA_FILTER_DEFINITION;
}
