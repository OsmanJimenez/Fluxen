import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AVIF_TO_JPG_DEFINITION } from './avif-to-jpg.definition';

@Component({
  selector: 'fx-feat-avif-to-jpg',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AvifToJpgComponent {
  readonly definition = AVIF_TO_JPG_DEFINITION;
}
