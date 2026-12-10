import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_COLOR_BLINDNESS_DEFINITION } from './image-color-blindness.definition';

@Component({
  selector: 'fx-feat-image-color-blindness',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageColorBlindnessComponent {
  readonly definition = IMAGE_COLOR_BLINDNESS_DEFINITION;
}
