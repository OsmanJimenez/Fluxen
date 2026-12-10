import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { THRESHOLD_IMAGE_DEFINITION } from './threshold-image.definition';

@Component({
  selector: 'fx-feat-threshold-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ThresholdImageComponent {
  readonly definition = THRESHOLD_IMAGE_DEFINITION;
}
