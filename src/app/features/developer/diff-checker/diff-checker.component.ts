import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DIFF_CHECKER_DEFINITION } from './diff-checker.definition';
import { computeLineDiff } from './diff-checker.logic';
@Component({
  selector: 'fx-diff-checker',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './diff-checker.component.html',
  styleUrl: './diff-checker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiffCheckerComponent {
  readonly def = DIFF_CHECKER_DEFINITION;
  readonly left = signal('const a = 1;\nconst b = 2;\nconsole.log(a + b);');
  readonly right = signal('const a = 1;\nconst b = 3;\nconst c = 4;\nconsole.log(a + b + c);');
  readonly diff = computed(() => computeLineDiff(this.left(), this.right()));
  readonly unified = computed(() => this.diff().map((d) => (d.kind === 'add' ? '+ ' : d.kind === 'del' ? '- ' : '  ') + d.text).join('\n'));
}
