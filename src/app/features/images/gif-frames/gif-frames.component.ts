import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GIF_FRAMES_DEFINITION } from './gif-frames.definition';

@Component({
  selector: 'fx-feat-gif-frames',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GifFramesComponent {
  readonly definition = GIF_FRAMES_DEFINITION;
}
