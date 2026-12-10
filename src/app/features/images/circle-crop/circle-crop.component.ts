import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { CIRCLE_CROP_DEFINITION } from './circle-crop.definition';

@Component({
  selector: 'fx-feat-circle-crop',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class CircleCropComponent {
  readonly definition = CIRCLE_CROP_DEFINITION;
}
