import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_MARGINS_DEFINITION } from './pdf-margins.definition';

@Component({
  selector: 'fx-feat-pdf-margins',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfMarginsComponent {
  readonly definition = PDF_MARGINS_DEFINITION;
}
