import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AVIF_TO_PNG_DEFINITION } from './avif-to-png.definition';

@Component({
  selector: 'fx-feat-avif-to-png',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AvifToPngComponent {
  readonly definition = AVIF_TO_PNG_DEFINITION;
}
