import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SORT_LINES_DEFINITION } from './sort-lines.definition';
import { LineSortMode, sortTextLines } from './sort-lines.logic';

@Component({
  selector: 'fx-feat-sort-lines',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sort-lines.component.html',
  styleUrl: './sort-lines.component.scss',
})
export class SortLinesComponent {
  readonly definition = SORT_LINES_DEFINITION;
  readonly text = signal('item 10\nitem 2\nbanana\napricot');
  readonly mode = signal<LineSortMode>('alpha-asc');
  readonly output = computed(() => sortTextLines(this.text(), this.mode()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
