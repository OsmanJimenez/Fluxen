import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SIGNATURE_EXTRACTOR_DEFINITION } from './signature-extractor.definition';

@Component({
  selector: 'fx-feat-signature-extractor',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class SignatureExtractorComponent {
  readonly definition = SIGNATURE_EXTRACTOR_DEFINITION;
}
