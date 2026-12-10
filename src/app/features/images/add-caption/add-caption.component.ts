import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ADD_CAPTION_DEFINITION } from './add-caption.definition';

@Component({
  selector: 'fx-feat-add-caption',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AddCaptionComponent {
  readonly definition = ADD_CAPTION_DEFINITION;
}
