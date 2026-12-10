import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SHARPEN_IMAGE_DEFINITION } from './sharpen-image.definition';

@Component({
  selector: 'fx-feat-sharpen-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class SharpenImageComponent {
  readonly definition = SHARPEN_IMAGE_DEFINITION;
}
