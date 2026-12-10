import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { COLORIZE_IMAGE_DEFINITION } from './colorize-image.definition';

@Component({
  selector: 'fx-feat-colorize-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ColorizeImageComponent {
  readonly definition = COLORIZE_IMAGE_DEFINITION;
}
