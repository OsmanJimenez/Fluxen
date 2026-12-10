import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_TO_PNG_DEFINITION } from './pdf-to-png.definition';

@Component({
  selector: 'fx-feat-pdf-to-png',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfToPngComponent {
  readonly definition = PDF_TO_PNG_DEFINITION;
}
