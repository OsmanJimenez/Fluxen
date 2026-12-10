import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GIT_BRANCH_NAME_DEFINITION } from './git-branch-name.definition';
import { generateGitBranchName } from './git-branch-name.logic';
@Component({
  selector: 'fx-git-branch-name',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './git-branch-name.component.html',
  styleUrl: './git-branch-name.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GitBranchNameComponent {
  readonly def = GIT_BRANCH_NAME_DEFINITION;
  readonly prefix = signal('feat');
  readonly ticket = signal('FLX-142');
  readonly title = signal('Decouple developer vertical slices');
  readonly branch = computed(() => generateGitBranchName(this.prefix(), this.ticket(), this.title()));
}
