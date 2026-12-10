import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GREEN_SCREEN_REMOVER_DEFINITION } from './green-screen-remover.definition';

@Component({
  selector: 'fx-feat-green-screen-remover',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GreenScreenRemoverComponent {
  readonly definition = GREEN_SCREEN_REMOVER_DEFINITION;
}
