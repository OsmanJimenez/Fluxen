import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_DELETE_PAGES_DEFINITION } from './pdf-delete-pages.definition';

@Component({
  selector: 'fx-feat-pdf-delete-pages',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfDeletePagesComponent {
  readonly definition = PDF_DELETE_PAGES_DEFINITION;
}
