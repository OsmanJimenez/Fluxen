import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_DIFF_DEFINITION } from './text-diff.definition';
import { diffTextByLines } from './text-diff.logic';

@Component({
  selector: 'fx-feat-text-diff',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-diff.component.html',
  styleUrl: './text-diff.component.scss',
})
export class TextDiffComponent {
  readonly definition = TEXT_DIFF_DEFINITION;
  readonly left = signal("Línea 1\nLínea 2 original\nLínea 3");
  readonly right = signal("Línea 1\nLínea 2 modificada\nLínea 3\nLínea 4 nueva");
  readonly rows = computed(() => diffTextByLines(this.left(), this.right()));
  readonly diffCount = computed(() => this.rows().filter((r) => r.kind !== 'same').length);
  onLeft(e: Event): void { this.left.set((e.target as HTMLTextAreaElement).value); }
  onRight(e: Event): void { this.right.set((e.target as HTMLTextAreaElement).value); }
}
