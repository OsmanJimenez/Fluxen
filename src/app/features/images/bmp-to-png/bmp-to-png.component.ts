import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BMP_TO_PNG_DEFINITION } from './bmp-to-png.definition';

@Component({
  selector: 'fx-feat-bmp-to-png',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BmpToPngComponent {
  readonly definition = BMP_TO_PNG_DEFINITION;
}
