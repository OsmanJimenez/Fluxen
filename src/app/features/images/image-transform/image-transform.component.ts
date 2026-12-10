import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_TRANSFORM_DEFINITION } from './image-transform.definition';

@Component({
  selector: 'fx-feat-image-transform',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageTransformComponent {
  readonly definition = IMAGE_TRANSFORM_DEFINITION;
}
