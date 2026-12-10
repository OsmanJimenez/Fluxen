import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_FONTS_DEFINITION } from './pdf-fonts.definition';

@Component({
  selector: 'fx-feat-pdf-fonts',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfFontsComponent {
  readonly definition = PDF_FONTS_DEFINITION;
}
