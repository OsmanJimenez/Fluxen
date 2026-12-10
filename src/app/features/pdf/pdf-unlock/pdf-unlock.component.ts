import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_UNLOCK_DEFINITION } from './pdf-unlock.definition';

@Component({
  selector: 'fx-feat-pdf-unlock',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfUnlockComponent {
  readonly definition = PDF_UNLOCK_DEFINITION;
}
