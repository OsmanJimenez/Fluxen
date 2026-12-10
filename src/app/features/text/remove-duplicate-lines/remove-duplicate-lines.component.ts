import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REMOVE_DUPLICATE_LINES_DEFINITION } from './remove-duplicate-lines.definition';
import { removeDuplicateLines } from './remove-duplicate-lines.logic';

@Component({
  selector: 'fx-feat-remove-duplicate-lines',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-duplicate-lines.component.html',
  styleUrl: './remove-duplicate-lines.component.scss',
})
export class RemoveDuplicateLinesComponent {
  readonly definition = REMOVE_DUPLICATE_LINES_DEFINITION;
  readonly input = signal("manzana\npera\nmanzana\nuva\npera");
  readonly output = computed(() => removeDuplicateLines(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
