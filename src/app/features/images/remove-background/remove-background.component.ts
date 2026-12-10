import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { REMOVE_BACKGROUND_DEFINITION } from './remove-background.definition';

@Component({
  selector: 'fx-feat-remove-background',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class RemoveBackgroundComponent {
  readonly definition = REMOVE_BACKGROUND_DEFINITION;
}
