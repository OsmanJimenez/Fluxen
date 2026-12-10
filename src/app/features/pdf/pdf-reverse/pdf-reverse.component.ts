import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_REVERSE_DEFINITION } from './pdf-reverse.definition';

@Component({
  selector: 'fx-feat-pdf-reverse',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfReverseComponent {
  readonly definition = PDF_REVERSE_DEFINITION;
}
