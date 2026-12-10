import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GIF_MAKER_MEDIA_DEFINITION } from './gif-maker-media.definition';

@Component({
  selector: 'fx-feat-gif-maker-media',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GifMakerMediaComponent {
  readonly definition = GIF_MAKER_MEDIA_DEFINITION;
}
