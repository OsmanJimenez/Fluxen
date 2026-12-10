import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FILE_SIZE_ANALYZER_DEFINITION } from './file-size-analyzer.definition';

@Component({
  selector: 'fx-feat-file-size-analyzer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FileSizeAnalyzerComponent {
  readonly definition = FILE_SIZE_ANALYZER_DEFINITION;
}
