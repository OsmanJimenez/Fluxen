import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_TO_WEBP_DEFINITION } from './pdf-to-webp.definition';

@Component({
  selector: 'fx-feat-pdf-to-webp',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfToWebpComponent {
  readonly definition = PDF_TO_WEBP_DEFINITION;
}
