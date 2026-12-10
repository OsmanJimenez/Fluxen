import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_WATERMARK_DEFINITION } from './pdf-watermark.definition';

@Component({
  selector: 'fx-feat-pdf-watermark',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfWatermarkComponent {
  readonly definition = PDF_WATERMARK_DEFINITION;
}
