import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIGNETTE_EFFECT_DEFINITION } from './vignette-effect.definition';

@Component({
  selector: 'fx-feat-vignette-effect',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VignetteEffectComponent {
  readonly definition = VIGNETTE_EFFECT_DEFINITION;
}
