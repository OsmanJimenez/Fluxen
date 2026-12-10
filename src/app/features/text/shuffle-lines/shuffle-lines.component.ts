import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SHUFFLE_LINES_DEFINITION } from './shuffle-lines.definition';
import { shuffleTextLines } from './shuffle-lines.logic';

@Component({
  selector: 'fx-feat-shuffle-lines',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shuffle-lines.component.html',
  styleUrl: './shuffle-lines.component.scss',
})
export class ShuffleLinesComponent {
  readonly definition = SHUFFLE_LINES_DEFINITION;
  readonly text = signal('Opción A\nOpción B\nOpción C\nOpción D\nOpción E');
  readonly nonce = signal(0);
  readonly output = computed(() => { this.nonce(); return shuffleTextLines(this.text()); });
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
  reshuffle(): void { this.nonce.update((v) => v + 1); }
}
