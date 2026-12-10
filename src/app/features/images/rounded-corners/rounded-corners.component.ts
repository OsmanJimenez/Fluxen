import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ROUNDED_CORNERS_DEFINITION } from './rounded-corners.definition';

@Component({
  selector: 'fx-feat-rounded-corners',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class RoundedCornersComponent {
  readonly definition = ROUNDED_CORNERS_DEFINITION;
}
