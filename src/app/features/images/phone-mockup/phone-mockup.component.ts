import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PHONE_MOCKUP_DEFINITION } from './phone-mockup.definition';

@Component({
  selector: 'fx-feat-phone-mockup',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PhoneMockupComponent {
  readonly definition = PHONE_MOCKUP_DEFINITION;
}
