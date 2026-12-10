import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SENTENCE_COUNTER_DEFINITION } from './sentence-counter.definition';
import { countSentencesDetailed } from './sentence-counter.logic';

@Component({
  selector: 'fx-feat-sentence-counter',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sentence-counter.component.html',
  styleUrl: './sentence-counter.component.scss',
})
export class SentenceCounterComponent {
  readonly definition = SENTENCE_COUNTER_DEFINITION;
  readonly text = signal('Primera oración breve. ¿Esta es la segunda? ¡Y aquí va la tercera!');
  readonly stats = computed(() => countSentencesDetailed(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
