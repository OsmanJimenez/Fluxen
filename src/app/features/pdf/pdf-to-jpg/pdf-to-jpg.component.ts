import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_TO_JPG_DEFINITION } from './pdf-to-jpg.definition';

@Component({
  selector: 'fx-feat-pdf-to-jpg',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfToJpgComponent {
  readonly definition = PDF_TO_JPG_DEFINITION;
}
