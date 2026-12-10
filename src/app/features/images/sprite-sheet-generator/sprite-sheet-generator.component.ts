import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SPRITE_SHEET_GENERATOR_DEFINITION } from './sprite-sheet-generator.definition';

@Component({
  selector: 'fx-feat-sprite-sheet-generator',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class SpriteSheetGeneratorComponent {
  readonly definition = SPRITE_SHEET_GENERATOR_DEFINITION;
}
