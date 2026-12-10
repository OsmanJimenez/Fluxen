import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { HUE_SHIFT_DEFINITION } from './hue-shift.definition';

@Component({
  selector: 'fx-feat-hue-shift',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class HueShiftComponent {
  readonly definition = HUE_SHIFT_DEFINITION;
}
