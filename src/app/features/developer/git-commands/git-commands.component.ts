import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GIT_COMMANDS_DEFINITION } from './git-commands.definition';
import { filterGitRecipes } from './git-commands.logic';
@Component({
  selector: 'fx-git-commands',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './git-commands.component.html',
  styleUrl: './git-commands.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GitCommandsComponent {
  readonly def = GIT_COMMANDS_DEFINITION;
  readonly query = signal('');
  readonly items = computed(() => filterGitRecipes(this.query()));
}
