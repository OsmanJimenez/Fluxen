import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_SPLIT_DEFINITION } from './image-split.definition';

@Component({
  selector: 'fx-feat-image-split',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageSplitComponent {
  readonly definition = IMAGE_SPLIT_DEFINITION;
}
