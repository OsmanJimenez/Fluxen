import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_DIFF_DEFINITION } from './markdown-diff.definition';
import { diffTextByLines } from './markdown-diff.logic';

@Component({
  selector: 'fx-feat-markdown-diff',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-diff.component.html',
  styleUrl: './markdown-diff.component.scss',
})
export class MarkdownDiffComponent {
  readonly definition = MARKDOWN_DIFF_DEFINITION;
  readonly left = signal("# Doc v1\n- Item A\n- Item B");
  readonly right = signal("# Doc v2\n- Item A\n- Item C");
  readonly rows = computed(() => diffTextByLines(this.left(), this.right()));
  readonly diffCount = computed(() => this.rows().filter((r) => r.kind !== 'same').length);
  onLeft(e: Event): void { this.left.set((e.target as HTMLTextAreaElement).value); }
  onRight(e: Event): void { this.right.set((e.target as HTMLTextAreaElement).value); }
}
