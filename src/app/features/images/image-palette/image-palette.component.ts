import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_PALETTE_DEFINITION } from './image-palette.definition';

@Component({
  selector: 'fx-feat-image-palette',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImagePaletteComponent {
  readonly definition = IMAGE_PALETTE_DEFINITION;
}
