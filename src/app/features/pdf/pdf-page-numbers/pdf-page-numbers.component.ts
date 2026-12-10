import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_PAGE_NUMBERS_DEFINITION } from './pdf-page-numbers.definition';

@Component({
  selector: 'fx-feat-pdf-page-numbers',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfPageNumbersComponent {
  readonly definition = PDF_PAGE_NUMBERS_DEFINITION;
}
