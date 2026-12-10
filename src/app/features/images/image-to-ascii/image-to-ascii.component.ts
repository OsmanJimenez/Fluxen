import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_TO_ASCII_DEFINITION } from './image-to-ascii.definition';

@Component({
  selector: 'fx-feat-image-to-ascii',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageToAsciiComponent {
  readonly definition = IMAGE_TO_ASCII_DEFINITION;
}
