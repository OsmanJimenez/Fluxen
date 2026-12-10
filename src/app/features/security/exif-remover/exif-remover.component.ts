import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { EXIF_REMOVER_DEFINITION } from './exif-remover.definition';

@Component({
  selector: 'fx-feat-exif-remover',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ExifRemoverComponent {
  readonly definition = EXIF_REMOVER_DEFINITION;
}
