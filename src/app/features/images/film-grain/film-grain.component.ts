import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FILM_GRAIN_DEFINITION } from './film-grain.definition';

@Component({
  selector: 'fx-feat-film-grain',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FilmGrainComponent {
  readonly definition = FILM_GRAIN_DEFINITION;
}
