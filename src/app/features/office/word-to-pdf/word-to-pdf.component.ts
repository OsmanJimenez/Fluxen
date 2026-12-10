import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { WORD_TO_PDF_DEFINITION } from './word-to-pdf.definition';

@Component({
  selector: 'fx-feat-word-to-pdf',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class WordToPdfComponent {
  readonly definition = WORD_TO_PDF_DEFINITION;
}
