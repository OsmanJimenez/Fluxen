import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ADD_TEXT_TO_IMAGE_DEFINITION } from './add-text-to-image.definition';

@Component({
  selector: 'fx-feat-add-text-to-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AddTextToImageComponent {
  readonly definition = ADD_TEXT_TO_IMAGE_DEFINITION;
}
