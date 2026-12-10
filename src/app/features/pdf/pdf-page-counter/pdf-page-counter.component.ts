import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_PAGE_COUNTER_DEFINITION } from './pdf-page-counter.definition';

@Component({
  selector: 'fx-feat-pdf-page-counter',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfPageCounterComponent {
  readonly definition = PDF_PAGE_COUNTER_DEFINITION;
}
