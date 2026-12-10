import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_BATES_DEFINITION } from './pdf-bates.definition';

@Component({
  selector: 'fx-feat-pdf-bates',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfBatesComponent {
  readonly definition = PDF_BATES_DEFINITION;
}
