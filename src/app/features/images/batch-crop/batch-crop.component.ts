import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_CROP_DEFINITION } from './batch-crop.definition';

@Component({
  selector: 'fx-feat-batch-crop',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchCropComponent {
  readonly definition = BATCH_CROP_DEFINITION;
}
