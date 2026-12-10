import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WORD_COUNTER_DEFINITION } from './word-counter.definition';
import { countWordsDetailed } from './word-counter.logic';

@Component({
  selector: 'fx-feat-word-counter',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './word-counter.component.html',
  styleUrl: './word-counter.component.scss',
})
export class WordCounterComponent {
  readonly definition = WORD_COUNTER_DEFINITION;
  readonly text = signal('Fluxen procesa texto localmente. Texto privado y rápido.');
  readonly stats = computed(() => countWordsDetailed(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
