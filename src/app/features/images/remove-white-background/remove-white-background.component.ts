import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { REMOVE_WHITE_BACKGROUND_DEFINITION } from './remove-white-background.definition';

@Component({
  selector: 'fx-feat-remove-white-background',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class RemoveWhiteBackgroundComponent {
  readonly definition = REMOVE_WHITE_BACKGROUND_DEFINITION;
}
