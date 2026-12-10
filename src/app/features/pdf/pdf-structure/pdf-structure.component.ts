import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_STRUCTURE_DEFINITION } from './pdf-structure.definition';

@Component({
  selector: 'fx-feat-pdf-structure',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfStructureComponent {
  readonly definition = PDF_STRUCTURE_DEFINITION;
}
