import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GIF_MAKER_DEFINITION } from './gif-maker.definition';

@Component({
  selector: 'fx-feat-gif-maker',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GifMakerComponent {
  readonly definition = GIF_MAKER_DEFINITION;
}
