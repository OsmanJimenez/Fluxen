import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PIXEL_ART_MAKER_DEFINITION } from './pixel-art-maker.definition';

@Component({
  selector: 'fx-feat-pixel-art-maker',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PixelArtMakerComponent {
  readonly definition = PIXEL_ART_MAKER_DEFINITION;
}
