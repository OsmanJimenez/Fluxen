import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_VERSION_DEFINITION } from './pdf-version.definition';

@Component({
  selector: 'fx-feat-pdf-version',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfVersionComponent {
  readonly definition = PDF_VERSION_DEFINITION;
}
