import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GAMMA_CORRECTION_DEFINITION } from './gamma-correction.definition';

@Component({
  selector: 'fx-feat-gamma-correction',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GammaCorrectionComponent {
  readonly definition = GAMMA_CORRECTION_DEFINITION;
}
