import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { MEME_GENERATOR_DEFINITION } from './meme-generator.definition';

@Component({
  selector: 'fx-feat-meme-generator',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class MemeGeneratorComponent {
  readonly definition = MEME_GENERATOR_DEFINITION;
}
