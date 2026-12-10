import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { LAPTOP_MOCKUP_DEFINITION } from './laptop-mockup.definition';

@Component({
  selector: 'fx-feat-laptop-mockup',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class LaptopMockupComponent {
  readonly definition = LAPTOP_MOCKUP_DEFINITION;
}
