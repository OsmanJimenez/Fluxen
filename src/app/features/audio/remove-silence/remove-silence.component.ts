import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { REMOVE_SILENCE_DEFINITION } from './remove-silence.definition';

@Component({
  selector: 'fx-feat-remove-silence',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class RemoveSilenceComponent {
  readonly definition = REMOVE_SILENCE_DEFINITION;
}
