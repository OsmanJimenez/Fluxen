import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CONVENTIONAL_COMMIT_DEFINITION } from './conventional-commit.definition';
import { buildConventionalCommit } from './conventional-commit.logic';
@Component({
  selector: 'fx-conventional-commit',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './conventional-commit.component.html',
  styleUrl: './conventional-commit.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConventionalCommitComponent {
  readonly def = CONVENTIONAL_COMMIT_DEFINITION;
  readonly type = signal('feat');
  readonly scope = signal('auth');
  readonly breaking = signal(false);
  readonly subject = signal('add WebAuthn passkey login');
  readonly body = signal('');
  readonly msg = computed(() => buildConventionalCommit(this.type(), this.scope(), this.breaking(), this.subject(), this.body()));
}
