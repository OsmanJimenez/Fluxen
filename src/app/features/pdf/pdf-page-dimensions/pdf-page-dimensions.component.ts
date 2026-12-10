import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_PAGE_DIMENSIONS_DEFINITION } from './pdf-page-dimensions.definition';

@Component({
  selector: 'fx-feat-pdf-page-dimensions',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfPageDimensionsComponent {
  readonly definition = PDF_PAGE_DIMENSIONS_DEFINITION;
}
