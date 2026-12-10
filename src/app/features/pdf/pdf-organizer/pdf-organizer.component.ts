import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_ORGANIZER_DEFINITION } from './pdf-organizer.definition';

@Component({
  selector: 'fx-feat-pdf-organizer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfOrganizerComponent {
  readonly definition = PDF_ORGANIZER_DEFINITION;
}
