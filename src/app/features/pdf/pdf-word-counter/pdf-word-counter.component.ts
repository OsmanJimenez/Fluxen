import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_WORD_COUNTER_DEFINITION } from './pdf-word-counter.definition';

@Component({
  selector: 'fx-feat-pdf-word-counter',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfWordCounterComponent {
  readonly definition = PDF_WORD_COUNTER_DEFINITION;
}
