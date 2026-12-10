import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_CROP_DEFINITION } from './pdf-crop.definition';

@Component({
  selector: 'fx-feat-pdf-crop',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfCropComponent {
  readonly definition = PDF_CROP_DEFINITION;
}
