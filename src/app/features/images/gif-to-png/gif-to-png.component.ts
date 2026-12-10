import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GIF_TO_PNG_DEFINITION } from './gif-to-png.definition';

@Component({
  selector: 'fx-feat-gif-to-png',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GifToPngComponent {
  readonly definition = GIF_TO_PNG_DEFINITION;
}
