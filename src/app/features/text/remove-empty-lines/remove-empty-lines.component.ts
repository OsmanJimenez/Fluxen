import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REMOVE_EMPTY_LINES_DEFINITION } from './remove-empty-lines.definition';
import { removeEmptyLines } from './remove-empty-lines.logic';

@Component({
  selector: 'fx-feat-remove-empty-lines',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-empty-lines.component.html',
  styleUrl: './remove-empty-lines.component.scss',
})
export class RemoveEmptyLinesComponent {
  readonly definition = REMOVE_EMPTY_LINES_DEFINITION;
  readonly input = signal("Línea 1\n\n   \nLínea 2\n\nLínea 3");
  readonly output = computed(() => removeEmptyLines(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
