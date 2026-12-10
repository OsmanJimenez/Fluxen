import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_BORDER_DEFINITION } from './image-border.definition';

@Component({
  selector: 'fx-feat-image-border',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageBorderComponent {
  readonly definition = IMAGE_BORDER_DEFINITION;
}
