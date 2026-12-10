import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_IMAGES_DEFINITION } from './batch-images.definition';

@Component({
  selector: 'fx-feat-batch-images',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchImagesComponent {
  readonly definition = BATCH_IMAGES_DEFINITION;
}
