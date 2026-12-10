import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ZIP_EXTRACT_DEFINITION } from './zip-extract.definition';

@Component({
  selector: 'fx-feat-zip-extract',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ZipExtractComponent {
  readonly definition = ZIP_EXTRACT_DEFINITION;
}
