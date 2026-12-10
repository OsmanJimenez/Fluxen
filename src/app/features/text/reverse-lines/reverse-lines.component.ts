import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REVERSE_LINES_DEFINITION } from './reverse-lines.definition';
import { reverseTextLines } from './reverse-lines.logic';

@Component({
  selector: 'fx-feat-reverse-lines',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reverse-lines.component.html',
  styleUrl: './reverse-lines.component.scss',
})
export class ReverseLinesComponent {
  readonly definition = REVERSE_LINES_DEFINITION;
  readonly input = signal("Primera línea\nSegunda línea\nTercera línea");
  readonly output = computed(() => reverseTextLines(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
