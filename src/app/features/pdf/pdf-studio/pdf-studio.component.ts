import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_STUDIO_DEFINITION } from './pdf-studio.definition';

@Component({
  selector: 'fx-feat-pdf-studio',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfStudioComponent {
  readonly definition = PDF_STUDIO_DEFINITION;
}
