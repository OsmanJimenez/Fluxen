import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_BOOKLET_DEFINITION } from './pdf-booklet.definition';

@Component({
  selector: 'fx-feat-pdf-booklet',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfBookletComponent {
  readonly definition = PDF_BOOKLET_DEFINITION;
}
