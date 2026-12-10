import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_TO_ICO_DEFINITION } from './image-to-ico.definition';

@Component({
  selector: 'fx-feat-image-to-ico',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageToIcoComponent {
  readonly definition = IMAGE_TO_ICO_DEFINITION;
}
