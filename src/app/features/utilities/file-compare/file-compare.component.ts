import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FILE_COMPARE_DEFINITION } from './file-compare.definition';

@Component({
  selector: 'fx-feat-file-compare',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FileCompareComponent {
  readonly definition = FILE_COMPARE_DEFINITION;
}
