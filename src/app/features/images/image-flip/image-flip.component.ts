import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_FLIP_DEFINITION } from './image-flip.definition';

@Component({
  selector: 'fx-feat-image-flip',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageFlipComponent {
  readonly definition = IMAGE_FLIP_DEFINITION;
}
