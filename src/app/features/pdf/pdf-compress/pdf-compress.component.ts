import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_COMPRESS_DEFINITION } from './pdf-compress.definition';

@Component({
  selector: 'fx-feat-pdf-compress',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfCompressComponent {
  readonly definition = PDF_COMPRESS_DEFINITION;
}
